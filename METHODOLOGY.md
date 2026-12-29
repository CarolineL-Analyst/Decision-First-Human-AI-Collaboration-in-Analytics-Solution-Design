# Methods and validation

[Project overview](README.md) · [Selected decisions](DECISION_LOG.md) · [Roadmap](ROADMAP.md) · [Live dashboard](https://carolinel-analyst.github.io/Decision-First-Human-AI-Collaboration-in-Analytics-Solution-Design/)

**Chicago Crime Dashboard · v1.0.1 · data and calculations frozen December 27, 2026**

How the measures are defined and calculated, how the results were checked, and what they cannot tell you. The dashboard's Method tab gives a shorter version. All rates, rankings and trends depend on reporting behavior, recording practices and the date the data were extracted.

## 1. Inputs and time periods

| Input | Snapshot | Use |
|---|---|---|
| [Chicago Police Department incident records](https://data.cityofchicago.org/d/ijzp-q8t2), individual records | Extracted October 29, 2026 | Overview, Business owners and Policing tabs; background measures on Home search. January 1, 2024 – October 21, 2026; 640 records dated December 31, 2023 in the extract are excluded |
| Same source, grouped by year, community area and FBI code | Extracted December 21, 2026 | Seven complete years, 2019–2025: annual rates and trends for 77 community areas |
| CMAP Community Data Snapshots, 2021–2026 releases | Retrieved December 20, 2026 | ACS five-year population, housing units, home values and rents; 2020 Census population for comparison |
| [Community area boundaries](https://data.cityofchicago.org/d/igwz-8jzy) | Retrieved December 22, 2026 | Which communities are adjacent |

The data are **reported incidents recorded by the Chicago Police Department**, dated by when the incident occurred. Crime that was never reported is not included.

**Calendar alignment.** Overview and Policing compare January 1 – October 21 of each year. Monthly charts flag October 2026 as a partial month. Heat maps combine the whole incident-level period; a concentration at midnight and other round hours may partly reflect approximate or unknown times.

**Snapshot alignment.** The two crime extracts were taken on different dates. For 2025, the incident extract contains 238,183 records and the later aggregate 238,341, before community exclusions. Historical records keep being revised, so a comparison can change even when the date range stays the same. The records contain no first-report date. See [decision 8](DECISION_LOG.md#8-do-all-crimes-reach-the-data-at-the-same-pace).

## 2. Units of analysis

- **Community area**: Chicago's 77 official community areas, for all per-capita rates, rankings and trends. Records with a missing or zero community code (211–396 a year) are excluded from these rates, and the city benchmark uses the same eligible records. They remain in the incident totals on the Overview and Policing tabs.
- **Police district**: 22 geographic districts plus two additional codes in the source data (31 and 61), shown separately so citywide totals reconcile. Districts and community areas are different geographies.
- **Address**: school assignment. Schools are not rolled up to communities, because attendance boundaries do not match community areas; the dashboard links to the official CPS School Locator.

## 3. Measures and denominators

| Measure | Numerator | Denominator |
|---|---|---|
| Serious violent crime | FBI 01A, 02, 03, 04A, 04B (homicide, criminal sexual assault, robbery, aggravated assault, aggravated battery), including domestic-related incidents | Per 1,000 residents per year |
| Property crime | FBI 05, 06, 07, 09 | Per 1,000 residents per year |
| Simple assault and battery, non-domestic | FBI 08A and 08B without a domestic flag, 2024–2025 | Annual average per 1,000 residents |
| Burglary at residential locations | FBI 05 at residential locations, 2024–2025 | Annual average per 1,000 housing units |
| Commercial burglary mix | FBI 05 at each commercial location type, 2024–2025 | All commercial burglaries |
| % of incidents with an arrest | Records with the arrest flag | All incidents in the selected group |
| Domestic share by type | Domestic-flagged incidents of that type | All incidents of that type |
| Crime-type mix within domestic incidents | Domestic-flagged incidents of that type | All domestic-flagged incidents |

“Serious violent crime” is the dashboard's display name for the FBI Part I violent offenses as published by the Chicago Police Department, not an official FBI metric name. The last two measures share a numerator but not a denominator: for January 1 – October 21, 2026, battery accounted for 51.0% of domestic-related incidents, while 53.2% of battery incidents carried the domestic flag. The arrest flag counts incidents; it does not measure clearance, convictions or the number of people arrested. The absence of a domestic flag does not mean the parties were strangers.

**Population.** Crime years 2019–2024 each use the CMAP release two years later (a release reflects data about two years older). 2025 uses the latest available release (2026), the same as 2024, so its population is a proxy. Overlapping five-year estimates smooth demographic change.

**Multi-year rates.** Total incidents across the years ÷ the sum of the annual population estimates × 1,000. The two background measures divide the two-year count by twice the 2026-release population or housing-unit estimate. Home values are owners' estimates and rents are existing leases, not current asking prices.

**Location classification.** Burglaries are grouped by how the recorded premises are used, not by who operates them. Residential garages count as residential; hotels and day care centers as commercial; nursing homes, construction sites, non-residential parking, streets and unspecified locations as other.

| 2024–2025 burglary group | Incidents |
|---|---:|
| Residential | 8,931 |
| Commercial | 3,907 |
| Other | 1,037 |
| **Total** | **13,875** |

Restaurants account for 1,253 of the 3,907 commercial burglaries (32.1%). That does not mean a restaurant faces a higher risk than a shop: comparing risk would need the number of establishments of each type and their exposure, such as opening hours.

## 4. Trend classification

The early window is 2019–2021 and the recent window 2023–2025; they share no years. 2022 appears in the rolling chart, which shows all five three-year windows. Adjacent rolling windows share two years of data, so part of their smoothness comes from the overlap. Single-year rates changed by a median of about 13% a year and changed direction 2.6 times on average; three-year averages changed by about 6% and changed direction about once.

Let $R_e, R_l$ be a community's early and recent rates and $C_e, C_l$ the city's. City rates pool counts and populations before dividing; the city rate rose from about 9.20 to 9.69 per 1,000 residents per year (+5.3%).

$$
q = \frac{R_l / R_e}{C_l / C_e}, \qquad d = q - 1
$$

The dashboard shows $100d$ percent. It is a ratio, not a subtraction: a community at −10% while the city is at −20% gives $0.90 / 0.80 - 1 = +12.5\%$ relative to the city, not +10 points. A community's own rate and its performance relative to the city can move in different directions.

A community is classified **improving** or **worsening** only if both hold; otherwise **no clear change**, meaning at least one test failed, not that nothing changed:

1. $|d| \ge 10\%$
2. $|z_{adj}| > 2$ (strictly)

The 10% threshold was chosen as a practical screening threshold for an exploratory dashboard aimed at home seekers and everyday investors; it reflects a design judgment, not user research. Sensitivity checks show how much the classification depends on it (section 5). Communities with fewer than 10,000 residents stay in the analysis with a caution marker.

## 5. Estimating random variation

Both z-values ask the same question: how large is this community's relative change compared with ordinary random variation? They differ in where the size of that variation comes from.

**Poisson z-value (comparison).** Assumes incidents occur independently. With the community's incident counts $A$ and $B$ in the early and recent windows:

$$
z_P = \frac{\ln q}{\sqrt{1/A + 1/B}}
$$

**Adjusted z-value (main method).** Checks the Poisson assumption against the data. Each community's expected count $E_{it}$ in year $t$ is its 2019–2025 share of all eligible serious violent incidents times that year's city total, which removes the citywide rise and fall. With observed counts $O_{it}$:

$$
\phi_i = \frac{1}{6}\sum_{t=2019}^{2025}\frac{(O_{it}-E_{it})^2}{E_{it}}, \qquad
z_{adj} = \frac{z_P}{\sqrt{\operatorname{median}_i(\phi_i)}}
$$

Seven annual observations and one fitted share leave six degrees of freedom. The median dispersion index across the 77 communities is 2.682714 (displayed as **2.68**), a variance about 2.7 times what the Poisson model predicts; the standard-deviation factor is 1.637899 (displayed as **1.64**). Calculations use the full-precision values. Possible contributors to the extra variation include clustering of incidents, changes in reporting patterns and other sources the model does not capture.

| Minimum relative change | Poisson: improving / worsening / no clear change | Adjusted |
|---|---:|---:|
| **10%** (used) | 10 / 25 / 42 | **8 / 15 / 54** |
| 15% | 4 / 24 / 49 | 3 / 15 / 59 |
| 20% | 3 / 19 / 55 | 2 / 14 / 61 |

Most communities that leave the worsening list under the adjusted method had low crime to begin with. Raising the threshold to 15% removes five communities from the improving group while leaving the worsening count unchanged.

**Simplifications.** One citywide median is used for all communities, so some vary more and some less. The calculation does not separately model uncertainty in the city benchmark, the dependence between a community and the city total it belongs to, or multiple comparisons across 77 areas. Treat the labels as exploratory screening results, not tests of causal claims.

## 6. Adjacent communities

Two communities are adjacent when their boundary points come within **10 meters**: 198 unique pairs, or 396 directed links. Tolerances from 1 to 30 meters give nearly identical results (197 pairs at 1 meter, 198 at 10 and 30). This is a boundary-based approximation, not a strict topological test. The earlier method, the five nearest community centers estimated from incident coordinates, produced 73 of 385 selections (19%) that failed the boundary test.

For each community, the neighbor value is the geometric mean of its neighbors' ratios $q$, minus one. It describes nearby trends without attributing causes. Under this community-level definition and comparison, no clear pattern of worsening next to improving communities was observed; this does not rule out displacement at a finer scale or over other periods.

## 7. Background measures and rankings

- **Denominator check.** Ranking 2025 serious violent crime rates with ACS estimates and then with 2020 Census counts gives a Spearman correlation of **0.997**, with a maximum shift of five places. This checks sensitivity to two resident population estimates; exposure from commuters and visitors is not measured.
- **Background measures.** Community rankings for serious violent crime correlate with non-domestic simple assault and battery (Spearman 0.89) and with residential burglary (0.73), but individual communities can rank very differently, which is why both are shown.
- **Lowest-crime ranking.** The top 15 includes ties at two decimals; Garfield Ridge and West Lawn both display 3.75, so 16 communities appear.

## 8. Precision

Values are stored and compared at full precision and rounded once, for display. Classification happens before rounding: a change of +9.996% can display as +10.0% and still fall below the threshold; an absolute z of 2.004 passes even though it displays as 2.00; exactly 2.000 fails. A value that rounds to zero is shown without a sign. The one exception is the lowest-crime ranking, which treats communities equal at the displayed two decimals as tied.

## 9. Validation and reproducibility

| Check | Evidence from the v1.0 freeze |
|---|---|
| Rebuild | A clean run from the nine raw inputs matched the nine published reference tables cell by cell, and 17 output files by SHA-256 checksum, including the four full-precision replacements |
| Dashboard inputs | Each of the 13 data sources the dashboard reads matched the regenerated file exactly |
| Separate calculation | A second AI-assisted implementation, written from the documented definitions, reproduced selected results: 539 community-year counts, population denominators, rolling rates, the dispersion index, all 77 z-values and the classification counts at three thresholds. A separate check of the adjacency calculation from the raw boundary file matched all 198 pairs at 10 meters. Both implementations used the same inputs and known benchmarks, so this is not a fully independent audit |
| Boundary cases | Tests on both the calculation and the dashboard's own classification function covered the inclusive 10% cutoff, the strict z cutoff, display rounding and ties. Switching to full precision changed four displayed percentages, removed a negative zero from one displayed z-value, and changed no classification under any of the six threshold and method settings |
| Snapshots | Two downloads seven weeks apart were compared to see how historical counts are revised |
| Publication | The six published tabs were checked against baseline screenshots of the frozen version; the crime-type filter was tested across tabs. A refresh checklist covers dates, ranked examples and written interpretations that could go out of date |

The calculation pipeline was rebuilt after some original calculation steps had not been kept. Matching the frozen outputs establishes reproducibility for these inputs. It does not establish that every earlier implementation detail was identical, or that every modeling choice is appropriate.

The public repository includes the [dashboard data](data/). Raw snapshots, the AI-generated Python scripts, the checksum manifest for raw inputs and pipeline outputs, and maintenance records are kept privately; the public files support inspection of every displayed result, while a full rebuild requires the private materials. **Planned for v1.1:** independent SQL validation by the project owner.

## 10. Limitations

- **Reported is not the same as occurred.** Reporting rates differ by crime type and community, and patrol activity affects what is recorded.
- **Recent counts are revised.** Between two downloads seven weeks apart, 2025 counts rose 0.71% for criminal sexual assault and 0.48% for fraud, compared with 0.04% for theft. This is consistent with late reporting but can also reflect data entry, reclassification or corrections. Read year-over-year comparisons of recent periods with caution.
- **Causes are not analyzed.** Changes may reflect policing, the economy, population shifts or reporting behavior. “Improving” does not mean a policy worked.
- **Regression to the mean.** Communities that start unusually high or low tend to drift toward the middle.
- **Low base.** A small increase in a community with a low reported crime rate can look like a large percentage; read the trend alongside the level.
- **Residents as the denominator.** In areas with substantial commuter and visitor activity, such as the Loop, incidents per resident may give a misleading impression of residents' individual exposure.
- **Community averages, not addresses.** Rates describe a community area and cannot establish risk at a particular address.
- **Not advice.** The dashboard describes public crime statistics, targets no group of people, and is not home-buying or investment advice.
