# Formula spot-checks — all 20 calculators

These are independent arithmetic spot-checks against the formulas implemented in `shared/app.js`. Inputs are illustrative. They are not legal, engineering or tax certification.

| # | Calculator | Inputs | Expected output |
|---:|---|---|---|
| 1 | Paint | 40 m², 2 coats, 10 m²/L, 10% reserve | 8.8 L |
| 2 | Wallpaper | 35 m², 5.2 m²/roll, 15% reserve | 8 rolls |
| 3 | Tile | Room 4×3 m, tile 60×30 cm, 10% reserve | 74 tiles |
| 4 | Laminate | Room 5×4 m, 2.2 m²/pack, 8% reserve | 10 packs |
| 5 | Concrete | 6×4 m, depth 15 cm, 5% reserve | 3.78 m³ |
| 6 | Plaster mix | 45 m², 10 mm, 1.2 kg/m²/mm, 30 kg/bag | 18 bags |
| 7 | Room area | 5×3.5 m | 17.5 m²; perimeter 17 m |
| 8 | Heating | 5×4×2.7 m, 40 W/m³ | 2.16 kW |
| 9 | Electricity | 250 kWh × 6.5 RUB | 1,625 RUB |
| 10 | Water | 8 m³ × 45 RUB | 360 RUB |
| 11 | Budget | 90,000 − 35,000 − 25,000 RUB | 30,000 RUB left |
| 12 | Savings | 20,000 initial; 10,000/month; 8% annual; 36 months; end-month contributions | ≈430,760 RUB |
| 13 | Debt payoff | 120,000 RUB; 18% annual; 12,000 RUB/month | 11 months; ≈10,994.72 RUB interest |
| 14 | Paycheck | 80,000 RUB gross; 13% entered deduction | 69,600 RUB |
| 15 | Overtime | 500 RUB/hour; 160 regular hours; 10 extra hours ×1.5 | 87,500 RUB |
| 16 | Freelancer rate | 120,000 RUB target + 15,000 RUB costs; 100 billable hours | 1,350 RUB/hour |
| 17 | Markup | 600 RUB cost; 50% markup | 900 RUB selling price |
| 18 | Gross margin | 1,000 RUB sale; 600 RUB cost | 40% margin; 400 RUB gross profit |
| 19 | Break-even | 100,000 RUB fixed; 1,500 RUB price; 700 RUB variable | 125 units |
| 20 | Marketplace profit | 2,000 RUB price; 800 cost; 15% fee; 120 logistics; 100 ads | 680 RUB contribution before tax/returns |

## Edge cases reviewed in code
- Empty, non-finite or negative values are rejected.
- Zero selling price avoids division by zero in margin calculation.
- Break-even is not reported when price is at or below variable cost.
- Debt payoff reports non-amortizing when the payment does not exceed monthly interest.
- Debt loop has a 1,200-month guard.
- Zero or positive monthly interest is supported; negative rates are excluded by input validation.

## Limits
The checks above verify arithmetic examples and key guards, not every browser/device combination or every jurisdiction. The calculators still require review against the user's real market and source assumptions before monetized public use.
