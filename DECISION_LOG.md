# Selected Decision Log

[Project overview](README.md) · [Live dashboard](https://carolinel-analyst.github.io/Decision-First-Human-AI-Collaboration-in-Analytics-Solution-Design/) · [Methods and validation](METHODOLOGY.md) · [Roadmap](ROADMAP.md)

Thirteen moments that changed what a user sees, how a result is calculated or what the dashboard deliberately leaves open, selected from about sixty entries in the full working log.

I set the questions and made the final decisions. AI tools proposed approaches, wrote code, ran comparisons and challenged assumptions, including mine. A second AI tool was sometimes used for cross-review. Where an AI suggestion was not adopted, or an AI made a mistake, that is recorded here too.

**Contents**

- **Designing for decisions:** [1. Start from the decision](#1-what-decision-is-this-for) · [2. No single score](#2-would-a-single-score-help-someone-choose-a-home)
- **Analytical judgment:** [3. Denominators](#3-what-should-the-rate-be-divided-by) · [4. What counts as improvement](#4-what-should-count-as-improvement) · [5. Expected variation](#5-how-much-variation-should-we-expect) · [6. Neighbors](#6-which-communities-are-actually-next-door)
- **Business context and data integrity:** [7. Burglary](#7-whose-burglary-risk-is-it) · [8. Late and missing reports](#8-do-all-crimes-reach-the-data-at-the-same-pace) · [9. Rounding](#9-when-should-a-number-be-rounded)
- **Human–AI collaboration:** [10. A misleading school score](#10-can-a-community-tell-a-family-which-school-serves-an-address) · [11. A wrong correction](#11-what-if-the-correction-is-wrong) · [12. Sentencing](#12-can-these-data-explain-why-crime-changed)
- **Knowing where to stop:** [13. Three times the answer was to do less](#13-knowing-where-to-stop)

---

## Designing for decisions

### 1. What decision is this for?

The first version was a general crime dashboard: citywide counts, trends and maps. But the same number means different things to different people. A community with high but falling violent crime may be a place a family avoids for now, and a place an investor wants to look at more closely.

I then turned to two practical questions: where to live, and which areas to avoid when investing. As the discussion developed, I began to frame the project around decision support: how different people could use the same data to make different decisions. Building on that idea, the AI mapped out nine potential user groups, along with their decisions, measures and views. I brought the discussion back to one question: what problem is each user trying to solve? I then narrowed the scope to four decision contexts the available data could meaningfully support, plus an Overview for everyone.

**Decision.** Organize the dashboard by user. Each of the four decision-focused tabs opens with the question it answers, what to consider, and what this data cannot answer.

**Impact.** The project changed from a crime dashboard into a decision-support case. Every later choice of measure, time window, unit and denominator was made by asking which user it serves.

### 2. Would a single score help someone choose a home?

At the start I considered a flexible tool that would let users weight crime, housing cost and other factors and rank communities by one score. That assumed people know their priorities before they see the alternatives.

North Center has a lower serious violent crime rate than Jefferson Park; Jefferson Park has less than half North Center's residential burglary rate, and lower home values and rents. Seeing differences of that size can change what a household is willing to trade. Choosing a hotel works the same way: a room that costs a little more but is beautiful can change a plan that seemed settled. Some conditions are also deal breakers that no advantage elsewhere can offset.

**Decision.** No composite score. Keep the measures side by side, rank by one clearly named measure at a time, and let readers compare the rest.

**Impact.** A household can start with one priority, discover a trade-off and reconsider its shortlist without reverse-engineering a score. A future decision tool would start from hard constraints and preferences, not a single number.

## Analytical judgment

### 3. What should the rate be divided by?

Raw incident counts are strongly influenced by how many people live in a community, so comparisons between communities need a rate. The population data offered two denominators: ACS five-year estimates, updated every year but based on a survey, and the 2020 Census, an actual count but only once a decade.

**Decision.** Use the corresponding ACS estimate for each year as the main denominator (2025 uses the latest available estimate as a proxy), and recalculate with the Census count as a check. Use housing units, not residents, for residential burglary.

**Impact.** Rankings of 2025 serious violent crime under the two population denominators had a Spearman correlation of 0.997; no community moved more than five places. This checks sensitivity to two resident population estimates. It does not measure exposure from commuters and visitors, which is listed as a limitation.

### 4. What should count as improvement?

Annual rates jumped around: single-year rates changed by a median of about 13% a year and changed direction 2.6 times on average. I asked whether a three-year window would show a trend rather than scattered points, and why a community should be compared with the city instead of only with itself. A five-year window would have left only three points in seven years.

For the size threshold, my own instinct before seeing the AI's proposal was also 10%: for home seekers and everyday investors, a 10% relative change is hard to ignore. That is a design judgment, so sensitivity checks at 15% and 20% show how much the classification depends on it.

**Decision.** Classify change using two non-overlapping periods, 2019–2021 and 2023–2025, relative to the citywide change, and require both a relative change of at least 10% and a statistical screen. Show five rolling three-year windows for context, and keep the current rate beside every trend.

**Impact.** If a local rate falls 10% while the city falls 20%, the local rate has fallen, yet it has risen 12.5% relative to the city. The label alone cannot tell both stories, so the dashboard never shows the label alone.

### 5. How much variation should we expect?

The first statistical screen assumed incidents occur independently, so random variation in a count is about its square root (a Poisson assumption). When the AI explained this, I asked whether this approach was specific to crime data or could also be applied in other domains. In exploring that question, the AI identified an assumption that had not yet been tested against the data.

An AI-assisted check found that the estimated variance was about 2.7 times the Poisson expectation, corresponding to a standard deviation roughly 1.64 times the expected level. Before comparing the two versions, I asked where each estimate of variation came from: one from a theoretical assumption, the other from the observed data.

**Decision.** Use the adjusted screen as the main method and show the Poisson version beside it on the Method tab.

**Impact.** Communities classified as worsening fell from 25 to 15. The ten still had observed increases; the evidence for calling them worsening was weaker. Most were low-crime communities where a few incidents create a large percentage.

### 6. Which communities are actually next door?

I asked whether a decline in crime in one community might reflect a shift to neighboring communities. To explore this possibility, the AI initially identified the five nearest communities using center points estimated from incident coordinates, and noted that this was an approximation, given differences in community shape and size. Without boundary data at hand, I considered this a reasonable starting point. I later downloaded the city's official boundary file, asked for the analysis to be rerun using boundary-based adjacency, and asked whether the current boundaries apply to historical incident records.

Of the 385 neighbor selections made with center points, 73 (19%) failed the boundary test; four of Edison Park's five "neighbors" were not adjacent. The boundaries have been essentially stable since 1980, and each incident's community was recorded when it was reported.

**Decision.** Treat communities as adjacent when their boundary points come within 10 meters (198 pairs; tolerances from 1 to 30 meters gave nearly identical results). Report the combined change among neighbors as context.

**Impact.** Adjacent communities tended to move together. No clear pattern of crime moving into the communities next to improving ones was found at the community level; the dashboard says this does not rule out displacement at a finer scale.

## Business context and data integrity

### 7. Whose burglary risk is it?

The Home search tab first used serious violent crime only. While reviewing it I asked what that headline category left out. Simple assault and simple battery sit outside it. The AI suggested adding burglary and described it as someone breaking into a home; a second review pointed out that the burglary code covers any structure, including businesses. Whether a burglary happened at a home or a shop matters differently to someone living somewhere and someone running a business.

In 2024–2025, about 64% of burglaries were at residential locations, 28% at commercial locations and 8% elsewhere. I decided the boundary cases: residential garages count as residential, hotels as commercial.

**Decision.** Name the headline measure *serious violent crime* and add two background columns for home seekers: non-domestic simple assault and battery per 1,000 residents, and burglary at residential locations per 1,000 housing units. Show burglary at commercial locations on the Business owners tab.

**Impact.** Community rankings for serious violent crime and residential burglary had a Spearman correlation of 0.73, yet individual communities ranked very differently. North Center is 5th lowest in serious violent crime but 38th in residential burglary. For a family considering North Center, that difference is the point.

### 8. Do all crimes reach the data at the same pace?

Thinking about what a victim may face before reporting, such as shame, difficulty gathering evidence or fear of exposure, I asked whether reporting delays could differ by crime type, for example for sexual assault or extortion.

We compared two downloads of the same historical year taken seven weeks apart. 2025 counts rose 0.71% for criminal sexual assault and 0.48% for fraud, but only 0.04% for theft. The net change of 158 records combined increases of 178 and decreases of 20 across community and offense-code groups. A second review set the limit of this evidence: the records have no first-report date, and data entry, reclassification and corrections can also change totals. The pattern is consistent with late reporting but does not prove it.

**Decision.** Describe these as net historical revisions. Treat recent year-over-year comparisons with caution, keep each download as a dated snapshot, and refresh all historical years, not only the newest, in later versions.

**Impact.** The dashboard now distinguishes historical revisions, which dated snapshots can reveal, from incidents never reported to police, which remain outside the data entirely. Both affect interpretation, but they need different evidence.

### 9. When should a number be rounded?

The data files stored rounded values, and the dashboard rounded them again for display and classified communities using the rounded values. A second review found four communities shown with the wrong last digit: West Garfield Park's −24.546% was stored as −24.55% and shown as −24.6% instead of −24.5%.

The display error was minor. The real risk was classification: a true change of +9.996%, stored as 10.00%, would pass a threshold it does not meet. None of the 77 communities fell into that gap, but a future refresh could put one there.

**Decision.** Keep full precision throughout the calculations and round only once, at display. Classification thresholds use full-precision values.

I made one deliberate exception, for the lowest-crime ranking. Garfield Ridge and West Lawn both display 3.75 incidents per 1,000 residents; the difference between them is less than 0.001. If only one appeared on the list, readers would have no visible explanation. I decided that communities tied at the displayed precision share the ranking.

**Impact.** Classifications were unchanged, four displayed percentages were corrected, and a negative zero was removed from the display. Boundary cases are now tested on the dashboard's own classification function.

I had faced a similar question when designing a turnaround-time KPI in an ERP project. I considered second-level precision because it could affect borderline cases. The client required minute-level measurement, which I also judged appropriate for the operational purpose. Durations were calculated in minutes and presented in days, the unit users found more meaningful.

Calculation precision, business rules and display precision are separate design decisions.

## Human–AI collaboration

### 10. Can a community tell a family which school serves an address?

The AI proposed combining school attendance boundaries with community areas into a community-level school measure, or showing school locations as a lighter alternative. I asked whether every community has its own elementary and high school. It does not: Chicago assigns schools by address, and boundaries do not match community areas. A second review pointed out that an area-weighted community school score means nothing to a family buying a specific home, and that the nearest school is not necessarily the assigned one. I also considered ZIP codes, but Chicago's roughly sixty ZIP codes are coarser than its several hundred elementary school boundaries.

**Decision.** No community school score. The Home search tab explains how assignment works and links to the official address-based CPS School Locator.

**Impact.** A principle used throughout: each dimension of a decision is shown at the level that is meaningful for it, and an authoritative existing tool is linked rather than rebuilt.

### 11. What if the correction is wrong?

Before release, a second AI tool reviewed five project documents. It found real problems, including a formula described as a subtraction when the calculation was a ratio, and wording that claimed more certainty than the method supports. But one earlier "correction" also turned out to be wrong: the first AI had told the second that a school year was mistyped after finding only an older release of the data. The newer release existed.

**Decision.** Settle disagreements by going back to the original source, not by deciding which AI sounds more convincing.

**Impact.** Checking the source also revealed something neither AI had noticed, a middle-school boundary layer. A working rule followed: an AI-generated correction deserves the same scrutiny as the original answer, and agreement between two AI tools is not independent proof.

### 12. Can these data explain why crime changed?

I expected that lighter sentencing for serious crimes would push crime up, and wanted to explore whether court outcomes could explain local trends. The AI challenged how certain that was: research on deterrence generally finds that the likelihood of being caught matters more than the severity of punishment, which is not the same as saying sentencing has no effect. It also separated the stages: the incident records include an arrest flag but do not follow cases through prosecution and sentencing, and court outcome data cover the whole county, not communities.

**Decision.** Keep the arrest indicator descriptive and leave causal claims about the justice system outside the analysis, listed as one possible cause of change.

**Impact.** The dashboard states what changed, not why. Measuring this would need a causal study design, and explaining it well would cost readers more than it helps their decisions.

## Knowing where to stop

### 13. Knowing where to stop

Three decisions where the right answer was to do less.

**Add another dimension?** Commercial burglary locations include day care centers, which can be run by businesses or non-profits. The AI reconstructed a location grouping that reproduced the published counts; I confirmed that grouping by how premises are used fits the purpose; and I decided not to split further by who operates them, because that split would not answer any additional question a business owner needs answered. Matching earlier numbers shows consistency, not that a rule is right; and a rule that is right does not always need refining. I also renamed the *Retail* tab *Business owners*, because it covers restaurants, offices, hotels and other workplaces.

**Generate a conclusion automatically?** The Policing tab adds one sentence comparing the district with the most incidents and the district with the largest increase. I asked for it to appear only when all crime types are selected. For a rare offense, a handful of incidents can put a district at the top of the percentage ranking. The filtered chart stays available for inspection. The Overview and Policing tabs share the crime-type selection; the other four tabs hide the filter and its headline so readers can see where it applies.

**Give one score?** See entry 2.

These three decisions concern analytical scope, the conditions for drawing a conclusion, and decision authority. Analytical signals should inform decisions. How far a decision can be automated depends on the evidence available, the risks involved and the authority delegated to the system; human accountability remains essential.
