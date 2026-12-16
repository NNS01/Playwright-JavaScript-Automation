# Playwright JavaScript Automation

A learning and practice repository for end-to-end, UI, API, and browser automation testing with [Playwright Test](https://playwright.dev/) and JavaScript.

The test suite demonstrates Playwright fundamentals using public demo websites and practice applications, including locators, assertions, alerts, frames, dropdowns, web tables, file uploads, mouse and keyboard actions, screenshots, hooks, annotations, retries, and API requests.

## Tech Stack

- Node.js
- JavaScript (CommonJS)
- Playwright Test
- Allure Playwright package (available for report generation)
- GitHub Actions

## Test Coverage

The tests are organized into the following areas:

- **Locators and form controls:** textboxes, radio buttons, checkboxes, built-in locators, and CSS/XPath locators
- **Browser interactions:** alerts, dropdowns, frames, drag-and-drop, mouse hover, and keyboard actions
- **Page handling:** multiple tabs and popup windows
- **Assertions:** standard and soft assertions
- **Data and tables:** web table interactions and JSON test data
- **File operations:** PDF uploads and screenshots
- **Lifecycle and organization:** hooks, test grouping, tags, annotations, retries, and generated reports
- **API testing:** GET, POST, PUT, and DELETE requests

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm
- Internet access for tests that use external demo sites and APIs

## Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/NNS01/Playwright-JavaScript-Automation.git
cd Playwright-JavaScript-Automation
npm install
npx playwright install
```

On Linux, install Playwright system dependencies when needed:

```bash
npx playwright install --with-deps
```

## Running Tests

Run the complete test suite in Chromium:

```bash
npx playwright test --project=chromium
```

Run all tests in headed mode:

```bash
npx playwright test --project=chromium --headed
```

Run a specific test file:

```bash
npx playwright test tests/PracticeTests/Locators.spec.js
```

Run tests by title:

```bash
npx playwright test -g "Drag And Drop"
```

Run tests by tag:

```bash
npx playwright test --grep @smoke
```

Open the Playwright UI mode:

```bash
npx playwright test --ui
```

## npm Script

The project includes this convenience script:

```bash
npm test
```

It runs the Chromium project in headed mode and filters for the test title **"Verify Drag And Drop"**.

## Project Structure

```text
.
|-- .github/workflows/
|   |-- playwright.yml        # Runs tests on push and pull requests
|   `-- auto-coderabbit.yml   # Requests an automated CodeRabbit review
|-- Programs/
|   |-- JavaScript Programs/  # Standalone JavaScript examples
|   `-- TypeScript Programs/  # Standalone TypeScript examples
|-- tests/
|   |-- Annotations/          # Annotations and tagged test examples
|   |-- Grooping/             # Test grouping examples
|   |-- PracticeTests/        # Playwright feature and locator examples
|   `-- TestScripts/          # End-to-end and API test scenarios
|-- playwright.config.js      # Playwright projects and shared settings
|-- package.json
`-- package-lock.json
```

## Configuration

The shared configuration is in `playwright.config.js`.

Key settings:

- Tests are discovered from the `tests/` directory
- Chromium/Desktop Chrome is the configured browser project
- Tests run serially by default with `fullyParallel: false`
- Tests retry once
- CI runs use one worker
- Traces are collected for each run
- Generated screenshots and videos are currently disabled

Firefox, WebKit, mobile projects, branded browsers, and custom base URLs are included as examples but commented out.

## Reports and Artifacts

The default Playwright reporter is `list`.

Example commands:

```bash
# Open the HTML report
npx playwright show-report

# Generate an Allure report if Allure reporting is configured
npx allure generate allure-results --clean
npx allure open allure-report
```

Playwright traces, reports, screenshots, Allure results, and test output directories are excluded by `.gitignore`.

## Continuous Integration

The GitHub Actions workflow:

1. Checks out the repository
2. Installs Node.js dependencies with `npm ci`
3. Installs Chromium and Playwright system dependencies
4. Runs the Playwright test suite
5. Uploads the generated `playwright-report/` directory as an artifact

The workflow runs for pushes and pull requests targeting `main` or `master`.
