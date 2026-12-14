# Profile maintenance

The README presents Sharanya's current learning focus and links to public work.
Keep project claims grounded in those repositories. The driftcheck test count
links to a dated CI run; update the number and link together when useful.

## Visuals

- `assets/hero.svg` illustrates the image alignment question in the introduction.
  At 560px and narrower, the name stacks and the subtitle gives way to the art.
- `assets/satquery.svg` and `assets/driftcheck.svg` illustrate the project links.
  Their transparent right edge leaves a gap before the text inside each link.
- `assets/learning-loop.svg` illustrates the process in the expandable section.
- `assets/activity.svg` shows twelve weekly totals from the public contribution
  calendar. Wide layouts label week endings. Narrow layouts show the date range.
  Change `renderActivity` in `scripts/update-activity.mjs` to restyle it.
- The banner, learning cycle and chart respect reduced-motion preferences.
- SVGs contain no executable JavaScript, remote fonts, embedded web pages, or
  third-party image services. Their static frames also carry the full meaning.

## Activity refresh

`Refresh public activity` runs daily at 07:17 UTC and can be run manually from
GitHub Actions. It uses Node 22, without package installation or an API token
for fetching data. The workflow token can write this repository to commit only
the generated chart and dataset.

The generator reads the anonymous public contribution calendar and groups the
latest 84 days into twelve seven-day totals. It validates the full calendar,
counts, dates, continuity and freshness before changing the output. A changed
GitHub response format fails the workflow and leaves the previous chart intact.
Public counts are used as displayed by GitHub; no private repository API is read.

Run locally:

```sh
node --test scripts/activity.test.mjs
node scripts/update-activity.mjs
```

For an offline check, pass `--source path/to/saved-public-calendar.html` to the
generator. Data stays in `data/activity.json` so the chart can be audited.
