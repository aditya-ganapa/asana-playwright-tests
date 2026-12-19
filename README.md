# Asana Demo – Data-Driven Playwright Tests

Automated UI tests for the Asana-like demo app, written in JavaScript with Playwright.
All six task scenarios are driven from one JSON file, so new cases can be added
without writing new test code.

## Setup
```bash
npm install
npx playwright install
```

## Run the tests
```bash
npm test              # all tests, all browsers (Chromium, Firefox, WebKit)
npm run test:headed   # watch the tests run in Chromium
npm run test:ui       # interactive mode
npm run report        # open the HTML report
```

## Project structure
- `test-data/taskCases.json` – the test scenarios (project, task, column, tags)
- `tests/tasks.spec.js` – loops over the JSON and generates one test per scenario
- `tests/login.spec.js` – verifies login works
- `helpers/boardHelpers.js` – reusable steps: login, open a project, find a task card

## Approach
- **Data-driven:** test logic is written once; each JSON entry becomes its own test.
- **Column-scoped checks:** each task is searched for only inside its expected column,
  so a task in the wrong column fails the test.
- **Exact tag check:** each card must have exactly the expected tags, no more and no less.
- **User-facing locators:** elements are found by role, label and text, like a real user.

## Adding a test case
Add an entry to `test-data/taskCases.json`:
```json
{ "id": 7, "project": "Web Application", "task": "API integration", "column": "Review", "tags": ["Feature", "High Priority"] }
```