# Twenty-Site Portfolio — Build Status

The source conversation "Заработок сайта на рекламе" is not present in the current project files. The current 20-site slate is therefore a provisional product portfolio based on practical calculator needs, not a transcription of that chat.

## Existing properties (not counted as new microsites)
- **SmartCalc Hub** — https://smart-business-calculators.relaxdev.ru. Existing static-first site with 52 tools, 11 language choices and 51 formula calculator landing pages plus a currency converter.
- **Tochnyy Raschet** — repository `goshbenrozhnov-web/tochnyy-raschet-new`. Existing construction and renovation calculators; production URL still needs verification.

## New 20-site microsite portfolio
These are twenty separate calculator projects in their own directories under `sites/`, currently served as routes in one static portfolio deployment. They are not twenty independently registered domains or hosting projects.

1. Paint estimator — paint litres by area, coats and coverage.
2. Wallpaper estimator — approximate roll count with fitting reserve.
3. Tile estimator — tile count by room and tile dimensions.
4. Laminate estimator — packs by room area and pack coverage.
5. Concrete estimator — volume by length, width and depth.
6. Plaster mix estimator — dry mix bags by area and layer thickness.
7. Room area calculator — floor area and perimeter.
8. Heating estimate — rough heat output by room volume and coefficient.
9. Electricity cost calculator — usage × entered tariff.
10. Water cost calculator — volume × entered tariff.
11. Monthly budget planner — income less fixed and variable expenses.
12. Savings calculator — initial amount, monthly contributions and assumed interest.
13. Debt payoff calculator — payoff time and estimated interest for constant payment.
14. Paycheck calculator — gross amount less a user-entered deduction rate.
15. Overtime calculator — regular hours plus overtime multiplier.
16. Freelancer hourly rate — target income plus costs divided by billable hours.
17. Markup calculator — selling price from cost and markup.
18. Gross margin calculator — gross profit as a share of selling price.
19. Break-even calculator — unit sales to cover fixed costs.
20. Marketplace profit calculator — sale price less entered purchase, platform, shipping and ad costs.

## Shared product principles
- One primary job per site, immediate result and no forced sign-up.
- Explain units, formula and assumptions.
- No dark patterns, fake urgency or accidental ad clicks.
- Mobile-first, accessible forms and fast static delivery.
- Privacy-first local calculation where practical.
- Monetization only after traffic, compliance, consent and ad-network eligibility are checked.

## Build and QA
See `sites/README.md` and `sites/tests/validate.mjs`. The portfolio includes 20 unique calculator routes, shared assets, a static validation script and a GitHub Actions workflow. No production deployment or ads have been activated.

## Market research caveat
The initial OpenSEO project is configured for US location data. Russian-language keyword volume from that market is not a reliable proxy for Russia or other Russian-speaking markets. Do not spend research credits on market sizing until the target geography is confirmed or a supported market code is selected.

## Next decisions before public launch
- Review the original "Заработок сайта на рекламе" conversation and reconcile its actual business model with this provisional slate.
- Confirm primary visitor geography and language priorities.
- Decide whether the 20 routes remain one portfolio or become separate subdomains/domains.
- Add verified owner/contact details and jurisdiction-specific legal disclosures.
- Validate formulas and domain-specific assumptions with a subject-matter reviewer.
- Add analytics and ad code only after consent/privacy review.
- Deploy to staging, test on mobile, check canonical URLs, sitemap, robots, structured data and Core Web Vitals.
- Obtain explicit approval before public production release or paid promotion.
