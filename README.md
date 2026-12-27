# Chicago Crime Dashboard · Decision-first analysis

An interactive dashboard of reported crime in Chicago's 77 community areas, organized around the decisions different people need to make: choosing a home, investing, running a business and planning police resources. It is also a case study in human–AI collaboration: the project owner defined the questions, judged the methods and accepted each result; an AI assistant did most of the calculation and implementation.

**Live dashboard:** open `index.html` through GitHub Pages (Settings → Pages → deploy from the `main` branch, root folder).

## What is in this repository

| Path | What it is |
|---|---|
| `index.html` | The dashboard: six tabs (Overview, Home search, Investors, Business owners, Policing, Method) |
| `assets/dash.js` | A small loader that reads the data files and draws the charts; it replaces the runtime the dashboard was prototyped in |
| `assets/theme.css` | Colors, spacing and type sizes |
| `lib/` | D3 7.9.0 (ISC license), stored here so the page does not depend on a CDN |
| `data/` | The 13 data files behind every chart, and `sources.json` describing each one with its sha256 |

## Human–AI collaboration

I defined the decision contexts, analytical requirements, metric definitions and validation priorities. AI tools contributed technical implementation in Python, statistical methodology suggestions, data processing and dashboard development. Throughout the project, I challenged assumptions, evaluated alternatives, identified inconsistencies and made the final analytical design decisions.

## Status

- Documentation in progress: a plain-language overview, the methodology and a selected decision log will be added.

- **Version 1.0**, frozen December 27, 2026.
- Results were calculated in Python with AI assistance. The calculation scripts, parameters and a version-freeze record are kept privately for reproducibility and maintenance; the published data files can be regenerated exactly from the raw downloads. Selected results have been independently recalculated from the source data with a separate AI-assisted implementation. Independent SQL validation by the project owner is planned for v1.1, and selected SQL scripts may be published then.
- The dashboard describes reported crime only. It does not measure every aspect of safety, explain why crime changed, or give home-buying or investment advice. Limitations are listed on the Method tab.

## Run locally

Browsers block loading data files from a page opened directly from disk, so serve the folder:

```
python3 -m http.server 8000
# then open http://localhost:8000/
```


## Data sources

- City of Chicago Data Portal, “Crimes – 2001 to Present” (dataset ijzp-q8t2), Chicago Police Department CLEAR system
- CMAP Community Data Snapshots (ACS five-year estimates)
- City of Chicago community area boundaries

Download dates are listed in the dashboard footer; each data file's checksum is in `data/sources.json`.
