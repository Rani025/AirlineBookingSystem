# Airline booking regression tests

This project uses Playwright Test and the Page Object Model (POM) to exercise
P0 flight-booking regressions on the QAClickJet demo site.

## Requirements

- Node.js 18 or newer
- npm

## Setup

```powershell
npm install
npx playwright install chromium
```

## Run

```powershell
npm run test:p0
```

Run all tests with `npm test`, or use `npm run test:headed` to see the browser.
The HTML report is written to `playwright-report/` and can be opened with
`npm run report`.

## P0 coverage

- Required departure and arrival city validation
- Destination options filtered for the selected departure
- Valid one-way booking with departure date
- Valid round-trip booking with departure and return dates
