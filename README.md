# Decision-First Human–AI Collaboration in Analytics Solution Design

**A Chicago crime dashboard built around the decisions people actually make.**

[Open the live dashboard](https://carolinel-analyst.github.io/Decision-First-Human-AI-Collaboration-in-Analytics-Solution-Design/) · [Selected decisions](DECISION_LOG.md) · [Methods and validation](METHODOLOGY.md) · [Roadmap](ROADMAP.md)

**Would you shortlist the same communities if you compared residential burglary instead of serious violent crime?**

Across Chicago's 77 community areas, only five of the ten with the lowest reported serious violent crime rates were also among the ten lowest for burglary at residential locations. Findings like this shaped the whole project around one question: *what would someone do differently with this information?*

## What this is

An interactive dashboard of reported crime in Chicago's 77 community areas. An Overview tab gives the citywide picture; four tabs start from a specific decision:

| Who | The decision | What the dashboard helps with |
|---|---|---|
| Someone choosing a home | Where to live | Serious violent crime per capita, three-year trends, residential burglary, home values and rents, how schools are assigned |
| An investor | Where to look more closely | Which communities improved or worsened relative to Chicago overall, and how their neighbors changed |
| A business owner | Where to open, when to staff, how to secure | When theft and robbery peak, where theft happens, which kinds of premises are burglarized |
| A police resource planner | Which patterns deserve a closer look | Monthly and hourly patterns, district counts and changes |

Each of the four decision-focused tabs opens with the question it answers, what to consider, and **what this data cannot answer**.

## Why “decision first”

The same number can mean opposite things to different people. A community where violent crime is high but falling may be a place a family avoids for now, and a place an investor wants to examine. Every measure, time window and comparison was chosen by asking which user it serves and what decision it informs.

**The safest-looking choice depends on what you count.** On serious violent crime alone, North Center is lower than Jefferson Park. But Jefferson Park's residential burglary rate is less than half of North Center's, and its home values and rents are lower too. Which is better depends on the household.

**Trend and level can point in different directions.**

| Community | Change relative to Chicago, 2019–21 to 2023–25 | Serious violent incidents per 1,000 residents per year, 2023–25 |
|---|---:|---:|
| West Garfield Park | −24.5% · improving | 37.63 |
| Edgewater | +21.1% · worsening | 3.93 |
| Chicago overall | — | 9.69 |

West Garfield Park improved relative to the city, yet its rate is still nearly four times the citywide rate. Edgewater worsened, but its rate remains well below it. The Investors tab pairs every trend with the current rate; together they suggest where to look more closely, not where to invest.

That is also why there is **no composite neighborhood score**. Different households weigh the same factors differently, some conditions are deal breakers rather than trade-offs, and people often discover what matters to them only after they see the options. The dashboard keeps each factor visible and leaves the trade-off to the user.

## Analytical choices and validation

- **Choosing the denominator for the question.** Community comparisons use incidents per 1,000 residents; residential burglary uses housing units. Incident counts are kept where operational volume is the question, as on the Policing tab.
- **Three-year windows, compared with the city.** Single years swing too much, so 2023–2025 is compared with 2019–2021, relative to Chicago's overall change over the same period.
- **Two conditions for a label.** A community is called improving or worsening only if its relative change, measured against the citywide trend, reaches at least 10% in either direction **and** passes a statistical screen adjusted for the variation observed in the data.
- **Limits stated where they matter.** Reported crime is not all crime, recent counts are still being revised, and the dashboard describes change without claiming to explain it.

Details: [METHODOLOGY.md](METHODOLOGY.md).

## Human–AI collaboration

The project has two layers.

**Human–AI collaboration in solution development.** I defined the decision contexts, analytical requirements, metric definitions and validation priorities. AI tools contributed the Python implementation, statistical method suggestions, data processing and dashboard development. I challenged assumptions, evaluated alternatives, caught inconsistencies and made the final design decisions. A second AI tool was used for cross-review, and its corrections were checked against the source data like any other.

For example, when the AI explained how random variation in incident counts is usually estimated, I asked whether this approach was specific to crime data or could also be applied in other domains. In exploring that question, the AI identified an assumption that had not yet been tested against the data. The data showed more variation than the assumption allowed for; after adjusting for it, the number of communities classified as worsening fell from 25 to 15. Most of the ten that dropped out were low-crime areas where a few incidents make a large percentage.

**Human judgment in decision support.** The dashboard itself contains no AI. But designing it meant deciding which judgments a system should make and which should stay with people: what to show, which risks to flag, when a conclusion is supported well enough to state automatically, and when to leave the choice to the user.

The same principle guided both layers: be explicit about where analytical assistance is valuable and where human judgment and accountability remain essential. How specific decisions were made, including AI suggestions that were not adopted and a time an AI challenged my own assumption: [DECISION_LOG.md](DECISION_LOG.md).

## Project background and delivery

I developed this project independently alongside my full-time job. Initial exploration and prototyping began in late October 2026. Most of the analytical design, development, validation and deployment took place between December 20 and 27, during evenings after work and the holiday break beginning December 24.

The analytical scope evolved as new questions emerged, assumptions were challenged and alternative approaches were evaluated. Given the available development time, I prioritized analytical integrity, decision relevance and reproducibility for the first release.

Version 1.0 was released on December 27, followed by a usability update (v1.0.1) on the same day. Further improvements to readability and information density are planned for subsequent releases.

## Status

- **Version 1.0.1.** Calculations were done in Python with AI assistance. The scripts, parameters and a version-freeze record are kept privately for reproducibility and maintenance; the published data files can be regenerated exactly from the raw downloads. Selected results were recalculated with a separate AI-assisted implementation.
- **Next (v1.1):** independent SQL validation of key results by the project owner, with the reconciliation published. Full plan, and what is deliberately out of scope: [ROADMAP.md](ROADMAP.md).

## In this repository

| Path | What it is |
|---|---|
| `index.html` | The dashboard |
| `assets/` | Data loading, chart drawing and styles |
| `lib/` | D3 7.9.0 (ISC license), kept here so the page has no external dependencies |
| `data/` | The 13 data files behind every chart; `sources.json` describes each one with its checksum |
| `DECISION_LOG.md` | Thirteen selected decisions and how they were made |
| `METHODOLOGY.md` | Definitions, calculations, validation and limitations |
| `ROADMAP.md` | What has been released, what is planned and what is out of scope |

To run locally, serve the folder (for example `python3 -m http.server 8000`) and open `http://localhost:8000/`; browsers block data files on pages opened directly from disk.

## Data sources

[Chicago Police Department incident records](https://data.cityofchicago.org/d/ijzp-q8t2) and [community area boundaries](https://data.cityofchicago.org/d/igwz-8jzy) from the City of Chicago Data Portal; population, housing and home values from CMAP Community Data Snapshots (American Community Survey five-year estimates). Download dates are in the dashboard footer and METHODOLOGY.md.

*This dashboard describes public crime statistics. It targets no group of people and is not home-buying or investment advice.*
