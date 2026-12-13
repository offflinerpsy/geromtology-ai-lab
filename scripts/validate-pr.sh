#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'EOF'
Usage:
  scripts/validate-pr.sh <pull-request-number> [--report] [--base <branch>]
  scripts/validate-pr.sh --branch <name> [--report] [--base <branch>]

Validate a pull request (or branch) as the hosting pipelines build it: the
head is merged into its base branch in a temporary worktree, then
pnpm install --frozen-lockfile and the validation scripts run on the merge
result. With --report, publish the ci/validate-pr commit status on the head.
Branch reporting requires an open pull request for that branch. The default
base is the pull request's base branch, or the repository default branch.
EOF
}

pr_number=""
branch=""
base=""
report=false

while (($#)); do
  case "$1" in
    --help|-h)
      usage
      exit 0
      ;;
    --branch)
      if (($# < 2)) || [[ -n "$pr_number" || -n "$branch" ]]; then
        echo "validate-pr: --branch requires one name and cannot be combined with a pull-request number" >&2
        usage >&2
        exit 2
      fi
      branch="$2"
      shift 2
      ;;
    --base)
      if (($# < 2)) || [[ -n "$base" ]]; then
        echo "validate-pr: --base requires one branch name" >&2
        usage >&2
        exit 2
      fi
      base="$2"
      shift 2
      ;;
    --report)
      report=true
      shift
      ;;
    -*)
      echo "validate-pr: unknown option: $1" >&2
      usage >&2
      exit 2
      ;;
    *)
      if [[ -n "$pr_number" || -n "$branch" ]] || [[ ! "$1" =~ ^[0-9]+$ ]]; then
        echo "validate-pr: expected one pull-request number or --branch <name>" >&2
        usage >&2
        exit 2
      fi
      pr_number="$1"
      shift
      ;;
  esac
done

if [[ -z "$pr_number" && -z "$branch" ]]; then
  usage >&2
  exit 2
fi

remote_url=$(git remote get-url origin)
case "$remote_url" in
  https://github.com/*) repo="${remote_url#https://github.com/}" ;;
  http://github.com/*) repo="${remote_url#http://github.com/}" ;;
  git@github.com:*) repo="${remote_url#git@github.com:}" ;;
  ssh://git@github.com/*) repo="${remote_url#ssh://git@github.com/}" ;;
  *)
    echo "validate-pr: origin must be a GitHub remote" >&2
    exit 2
    ;;
esac
repo="${repo%/}"
repo="${repo%.git}"
if [[ ! "$repo" =~ ^[^/]+/[^/]+$ ]]; then
  echo "validate-pr: could not derive owner/repository from origin" >&2
  exit 2
fi

pr_url=""
if [[ -n "$pr_number" ]]; then
  pr_data=$(gh pr view "$pr_number" --repo "$repo" --json headRefName,headRefOid,url,baseRefName --jq '[.headRefName, .headRefOid, .url, .baseRefName] | @tsv')
  IFS=$'\t' read -r branch sha pr_url pr_base <<< "$pr_data"
  [[ -n "$base" ]] || base="$pr_base"
else
  sha=$(git ls-remote origin "refs/heads/$branch" | awk 'NR == 1 { print $1 }')
  if [[ -z "$sha" ]]; then
    echo "validate-pr: branch not found on origin: $branch" >&2
    exit 1
  fi
  if [[ -z "$base" ]]; then
    base=$(gh repo view "$repo" --json defaultBranchRef --jq '.defaultBranchRef.name')
  fi
fi

if [[ ! "$sha" =~ ^[0-9a-fA-F]{40,64}$ ]]; then
  echo "validate-pr: invalid head SHA" >&2
  exit 1
fi

if [[ "$report" == true && -z "$pr_url" ]]; then
  pr_url=$(gh pr list --repo "$repo" --head "$branch" --state open --limit 1 --json url --jq '.[0].url // empty')
  if [[ -z "$pr_url" ]]; then
    echo "validate-pr: --report with --branch requires an open pull request" >&2
    exit 1
  fi
fi

temp_dir=$(mktemp -d "${TMPDIR:-/tmp}/validate-pr.XXXXXX")
worktree_dir="$temp_dir/worktree"
cleanup() {
  local status=$?
  trap - EXIT
  git worktree remove --force "$worktree_dir" >/dev/null 2>&1 || true
  rm -rf "$temp_dir"
  exit "$status"
}
trap cleanup EXIT

git fetch --quiet origin "$sha" "$base"
git worktree add --quiet --detach "$worktree_dir" "origin/$base"
base_sha=$(git -C "$worktree_dir" rev-parse HEAD)

validation_status=0
description=""

if ! git -C "$worktree_dir" merge --no-edit --no-ff "$sha" >"$temp_dir/merge.log" 2>&1; then
  git -C "$worktree_dir" merge --abort >/dev/null 2>&1 || true
  validation_status=1
  description="Does not merge cleanly into $base"
  echo "validate-pr: the head does not merge cleanly into $base:" >&2
  sed -n '1,20p' "$temp_dir/merge.log" >&2
else
  script_names=$(cd "$worktree_dir" && node -e "process.stdout.write(JSON.stringify(Object.keys(require('./package.json').scripts || {})))")
  has_script() { [[ ",$script_names," == *'"'"$1"'"'* ]]; }
  run_cmd=""
  if has_script validate; then
    run_cmd="pnpm run validate"
  else
    for name in typecheck test lint; do
      if has_script "$name"; then
        run_cmd="${run_cmd:+$run_cmd && }pnpm run $name"
      fi
    done
  fi
  if [[ -z "$run_cmd" ]]; then
    validation_status=1
    description="No validation scripts found in package.json"
    echo "validate-pr: no validate, typecheck, test or lint script found" >&2
  else
    (
      cd "$worktree_dir" && pnpm install --frozen-lockfile && eval "$run_cmd"
    ) || validation_status=$?
    if ((validation_status == 0)); then
      description="Merge into $base: validation passed ($run_cmd)"
    else
      description="Merge into $base: validation failed, exit $validation_status ($run_cmd)"
    fi
  fi
fi

if ((validation_status == 0)); then
  state="success"
else
  state="failure"
fi

printf 'validate-pr: exit_code=%d state=%s head=%s base=%s@%s\n' \
  "$validation_status" "$state" "$sha" "$base" "${base_sha:0:8}"

if [[ "$report" == true ]]; then
  gh api "repos/$repo/statuses/$sha" --method POST \
    -f state="$state" \
    -f target_url="$pr_url" \
    -f description="$description" \
    -f context="ci/validate-pr" >/dev/null
fi

exit "$validation_status"
