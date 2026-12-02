# TestRepo3Actions

A basic tic-tac-toe page used to try the [`aws-actions/devops-agent-qa`](https://github.com/aws-actions/devops-agent-qa) GitHub Action.

On every push to `main`, `.github/workflows/deploy.yml`:

1. **unit-tests**: runs the game-rule tests (`npm test`).
2. **deploy**: publishes `site/` to GitHub Pages (the deployment stage).
3. **release-tests**: runs `aws-actions/devops-agent-qa@v1`. Release Testing is deprecated, so the action only logs a deprecation warning and passes. It no longer sends the webhook or creates a Check Run.

## Setup

1. **GitHub Pages**: Settings → Pages → Source: **GitHub Actions**. On a free GitHub plan, Pages needs the repository to be public.
2. **Agent Space**: install the AWS DevOps Agent GitHub App on this account, add this repository as a Pipeline Source, and create a webhook (Settings → Webhooks).
3. **Repository secrets** (Settings → Secrets and variables → Actions): `DEVOPS_AGENT_WEBHOOK_URL` and `DEVOPS_AGENT_WEBHOOK_SECRET` from that webhook.

## Run locally

```bash
npm test                         # game-rule tests
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
# then open http://127.0.0.1:8000
```
