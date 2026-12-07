# Playwright with MCP

An AI-assisted Playwright test automation project that brings together
Playwright tests, MCP-based browser automation workflows, and GitHub
Copilot custom agents for test planning, test generation, and test
healing assistance.

> **Project status:** This repository contains the test automation
> starter project, agent instruction files, and GitHub Actions
> workflows. Configure your own MCP server and compatible AI tooling
> locally before using MCP-assisted workflows.

## Features

-   **Playwright test automation** using TypeScript.
-   **AI-assisted test planning** through the Playwright Test Planner
    agent.
-   **Test generation assistance** through the Playwright Test Generator
    agent.
-   **Test healing assistance** through the Playwright Test Healer
    agent.
-   **Test plans and documentation** maintained in the `specs/`
    directory.
-   **GitHub Actions integration** for running Playwright tests in CI.
-   **Playwright configuration** managed through `playwright.config.ts`.

## Tech Stack

-   [Playwright](https://playwright.dev/) --- browser automation and
    end-to-end testing.
-   TypeScript --- test and configuration source files.
-   Model Context Protocol (MCP) --- integration approach for connecting
    AI tools with external capabilities.
-   GitHub Actions --- continuous integration.
-   GitHub Copilot custom agents --- agent instruction files stored in
    `.github/agents/`.

## Repository Structure

``` text
Playwright-with-MCP/
├── .github/
│   ├── agents/
│   │   ├── playwright-test-generator.agent.md
│   │   ├── playwright-test-healer.agent.md
│   │   └── playwright-test-planner.agent.md
│   └── workflows/
│       ├── copilot-setup-steps.yml
│       └── playwright.yml
├── specs/
│   ├── README.md
│   ├── home-shopping-navigation-test-plan.md
│   └── login-test-plan.md
├── tests/
│   ├── auth.setup.ts
│   ├── auth-state.spec.ts
│   ├── example.spec.ts
│   └── seed.spec.ts
├── .gitignore
├── notes.md
├── package.json
├── package-lock.json
└── playwright.config.ts
```

## Prerequisites

Before getting started, install:

-   [Node.js](https://nodejs.org/) (use a version supported by your
    installed Playwright dependencies).
-   npm (included with Node.js).
-   Git.
-   Visual Studio Code (recommended).
-   A compatible AI coding assistant and an MCP server configuration if
    you plan to use the MCP-assisted workflows.

## Getting Started

### 1. Clone the repository

``` bash
git clone https://github.com/Sherryy-7/Playwright-with-MCP.git
cd Playwright-with-MCP
```

### 2. Install dependencies

``` bash
npm ci
```

### 3. Install Playwright browsers

``` bash
npx playwright install
```

On Linux CI machines, you may need the browser system dependencies as
well:

``` bash
npx playwright install --with-deps
```

## Running Tests

Set `SCRIPTEDQA_USERNAME` and `SCRIPTEDQA_PASSWORD` in the environment
before running tests. The setup project logs in through the UI and saves
the authenticated browser state to `playwright/.auth/user.json`, which is
ignored by Git.

Run the complete Playwright test suite:

``` bash
npx playwright test
```

Run the cart Cucumber scenarios with the saved authenticated state:

``` powershell
node --import tsx .\node_modules\@cucumber\cucumber\bin\cucumber.js features\cart.feature --import features\support\world.ts --import features\support\hooks.ts --import features\step_definitions\cart.steps.ts --format progress --parallel 1
```

Run a specific test file:

``` bash
npx playwright test tests/example.spec.ts
```

Run tests with the Playwright UI:

``` bash
npx playwright test --ui
```

Open the latest HTML report (when a report has been generated):

``` bash
npx playwright show-report
```

The exact browser projects, reporters, and execution settings are
defined in `playwright.config.ts`.

## AI-Assisted Agents

The repository includes three GitHub Copilot custom agent instruction
files in `.github/agents/`:

  -----------------------------------------------------------------------
  Agent                               Intended responsibility
  ----------------------------------- -----------------------------------
  **Playwright Test Planner**         Helps analyse a feature and prepare
                                      structured test scenarios or test
                                      plans.

  **Playwright Test Generator**       Helps turn test scenarios into
                                      Playwright test code.

  **Playwright Test Healer**          Helps investigate failing or
                                      unstable tests and propose
                                      corrections.
  -----------------------------------------------------------------------

These files provide agent guidance; actual behaviour depends on the AI
assistant, its available tools, and the context supplied to it. Review
generated tests and suggested fixes before relying on them.

## MCP Configuration

MCP configuration is environment-specific. Add and configure the
Playwright MCP server in your own supported AI client, following that
client's current documentation.

Local editor/MCP configuration files are intentionally excluded from
version control where applicable. Do not commit API keys, access tokens,
passwords, private environment files, or machine-specific configuration.

## Continuous Integration

The repository includes a Playwright GitHub Actions workflow:

``` text
.github/workflows/playwright.yml
```

The workflow is intended to run Playwright tests in GitHub Actions.
Check the workflow file for its configured triggers, runtime version,
browser installation, test command, and report/artifact handling.

## Test Plans

Test planning documents are available in `specs/`:

-   `login-test-plan.md`
-   `home-shopping-navigation-test-plan.md`

These documents can be used as a starting point for reviewing coverage
and creating or extending automated tests.

## Contributing

Suggestions and improvements are welcome:

1.  Fork the repository.
2.  Create a feature branch.
3.  Make your changes and run the relevant tests.
4.  Open a pull request with a clear summary of the changes.

## Author

**Shehroz Jamal**

-   GitHub: [@Sherryy-7](https://github.com/Sherryy-7)

------------------------------------------------------------------------

If you find this project useful, consider giving the repository a ⭐ on
GitHub.
