#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'EOF'
Usage:
  scripts/validate-pr.sh <pull-request-number> [--report]
  scripts/validate-pr.sh --branch <name> [--report]

Run pnpm install --frozen-lockfile and pnpm run validate in a temporary
worktree. With --report, publish the ci/validate-pr commit status. Branch
reporting requires an open pull request for that branch.
EOF
}

pr_number=""
branch=""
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
  pr_data=$(gh pr view "$pr_number" --repo "$repo" --json headRefName,headRefOid,url --jq '[.headRefName, .headRefOid, .url] | @tsv')
  IFS=$'\t' read -r branch sha pr_url <<< "$pr_data"
else
  sha=$(git ls-remote origin "refs/heads/$branch" | awk 'NR == 1 { print $1 }')
  if [[ -z "$sha" ]]; then
    echo "validate-pr: branch not found on origin: $branch" >&2
    exit 1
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

git fetch origin "$sha"
git worktree add --detach "$worktree_dir" "$sha"

validation_status=0
(
  cd "$worktree_dir" && pnpm install --frozen-lockfile && pnpm run validate
) || validation_status=$?

if ((validation_status == 0)); then
  state="success"
  description="Local pnpm run validate passed"
else
  state="failure"
  description="Local pnpm run validate failed (exit $validation_status)"
fi

printf 'validate-pr: exit_code=%d state=%s branch=%s sha=%s\n' \
  "$validation_status" "$state" "$branch" "$sha"

if [[ "$report" == true ]]; then
  gh api "repos/$repo/statuses/$sha" --method POST \
    -f state="$state" \
    -f target_url="$pr_url" \
    -f description="$description" \
    -f context="ci/validate-pr" >/dev/null
fi

exit "$validation_status"
