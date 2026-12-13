# Security Policy

## Supported version

The `cloudflare/production` branch is the supported version and deploys the production application. Security fixes should target that branch.

## Report a vulnerability

Use GitHub private vulnerability reporting: open the repository's **Security** tab and select **Report a vulnerability**, or use the [private vulnerability report form](https://github.com/offflinerpsy/geromtology-ai-lab/security/advisories/new). Do not disclose an unresolved vulnerability in a public issue.

## Project-specific rules

- Do not include AI keys or Cloudflare credentials in issues. Never commit secret material, authentication cookies or raw private requests.
- Health check-in answers run entirely in browser memory and never leave the browser. Do not send them to AI, store them remotely or include them in issue reports.
- The enquiry inbox is private. Do not disclose personal enquiry records or treat the inbox as a public API.
