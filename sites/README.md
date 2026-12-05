# ПростоСчёт — 20 simple calculator microsites

This is a first implementation of 20 focused Russian-language calculator tools in one static portfolio deployment.

## Preview
Open `sites/index.html` locally or deploy the `sites` directory as the static output directory. The 20 tools are separate routes under the same portfolio deployment; they are not 20 registered domains.

## Contents
- `index.html` — directory of all 20 calculators.
- `shared/app.js` — client-side calculator logic.
- `shared/style.css` — responsive visual system.
- `<slug>/index.html` — dedicated page for each calculator.
- `privacy.html`, `about.html` — draft disclosures; owner contact details must be completed before launch.
- `tests/validate.mjs` — static integrity checks.\n- `tests/formula-cases.md` — 20 hand-checked sample calculations and edge-case notes.

## Local preview
Run a static server from this directory, for example:
`python -m http.server 8080`
Then open `http://localhost:8080`.

## Deploy
For a single portfolio site, configure a static host with `sites` as the project root/output directory and no build command. Configure a custom domain only after DNS ownership and hosting settings are confirmed.

To make separate domains, each microsite must be packaged and deployed separately with its own assets, domain, privacy/contact details and SEO canonical URLs. That is not done in this branch.

## Important
No ads, analytics or external tracking are enabled. Add them only after reviewing consent, privacy and ad-network rules. All default values are examples; estimates are not professional advice.
