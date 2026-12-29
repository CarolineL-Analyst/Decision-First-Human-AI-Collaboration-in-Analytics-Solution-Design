# Roadmap

**The project is open-ended. Each release has a finish line.**

This dashboard is a living portfolio project: a place to keep exploring new decision contexts, data sources and analytical methods. Each release has a defined scope and is finished before the next begins. Items below are grouped by how firmly they are committed.

## Released

| Version | Date | Scope |
|---|---|---|
| 1.0 | December 27, 2026 | Decision-first dashboard for four user groups; per-capita rates and three-year trends for 77 community areas; method and limitations; standalone public version |
| 1.0.1 | December 27, 2026 | Charts drawn correctly the first time a tab opens; headline and crime-type filter shown only on the tabs they apply to |

## Planned

| Version | Scope | Commitment |
|---|---|---|
| 1.0.x | Lighter reading: one-sentence takeaways above charts, longer explanations moved into expandable sections. Wording and layout only; no change to numbers or logic | Planned |
| 1.1 | **Independent validation.** Recalculate key results in SQL, written by the project owner independently of the Python implementation; reconcile the two and publish the differences, their causes and any corrections | Committed |
| 1.2 | **Data refresh and expansion.** Full-year 2026 data, with all historical years downloaded again so that revisions to past records are included. Road safety for pedestrians and cyclists, using the city's traffic crash records placed into community areas by crash location; injuries need an exposure measure (how many people walk or cycle), which is not directly available, so possible proxies such as car-free households will first be evaluated for suitability, with their limits stated. Access to public transit, measured as the share of residents within walking distance of a station rather than the number of stations | Direction set; scope may be adjusted |

A data refresh can change earlier results, for example a community moving from “improving” to “no clear change”. That would not mean the earlier version was wrong: it reflected the data available at the time. Each release keeps its own data snapshot so its results can be reproduced.

## Exploring (no dates)

- **Commercial burglary exposure:** whether counts of establishments by type (for example from business license data) and opening hours can support fairer comparisons across commercial location types; today's mix shows where burglaries occur, not which kind of business faces more risk
- Access to healthcare (whether services such as emergency and pediatric care are reachable, not just whether a facility exists)
- Spatial analysis below the community level
- Comparing the same decision-first approach across cities
- A decision tool that starts from users' hard constraints and preferences, lets them relax conditions and compare shortlists, without collapsing everything into one score

## Deliberately out of scope

| Not planned | Why |
|---|---|
| A composite neighborhood score | Households differ in priorities and deal breakers, and a single score can hide the trade-offs that should stay with the user |
| Community-level school ratings | Schools are assigned by address, and attendance boundaries do not match community areas; the dashboard links to the official address lookup instead |
| Causal analysis of crime and home prices | The two are related, but which drives which, and with what lag, cannot be determined from this data |
| The effect of arrests, prosecution and sentencing on crime | Hard to measure at the community level and costly to explain well; noted as a possible cause of change, not analyzed |
