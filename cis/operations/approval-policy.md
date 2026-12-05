# Approval, Security and Budget Policy

## Approval required
Explicit user approval is required immediately before:
- publishing or scheduling any public post, video, website or ad;
- spending money, buying credits, starting a paid generation or paid API operation;
- deploying to production or changing DNS, domains, billing or live integrations;
- sending email/messages or contacting third parties;
- deleting, overwriting or making irreversible changes to external data;
- changing advertising budgets, bids, campaigns or account settings.

Approval must identify the exact action, target, payload/version and cost. A broad instruction such as "build everything" is not approval for later spending or public publication.

## Secrets
- Keep secrets in environment variables or a secrets manager.
- Commit only `.env.example` placeholders.
- Never expose Supabase service-role keys to browsers.
- Enable Row Level Security on exposed Supabase tables.
- Restrict GitHub tokens to minimum repository scope.
- Rotate credentials if they appear in logs or commits.

## Budget controls
- Set a per-task ceiling before paid work.
- Check live price and account balance before generation.
- Stop on billing blocks; do not retry or switch accounts automatically.
- Prefer free/limited tiers for prototypes, but record their limits.

## Audit record
Record: timestamp, actor, task ID, action, target, payload hash or version, approval reference, cost, result and rollback path.

## Release checklist
- [ ] QA passed
- [ ] Legal/privacy/ad-policy review completed
- [ ] Analytics and consent configured appropriately
- [ ] Backup and rollback prepared
- [ ] User approved exact release
