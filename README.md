# RudderStack Cucumber.js Test Project

This project has been converted from a Playwright test to a Cucumber.js project with Playwright integration, featuring **Page Object Model (POM)** and **environment configuration management**.

## Project Structure

```
practise123/
├── config/
│   └── environment.ts               # Environment configuration manager
  ├── features/
  │   ├── rudderstack.feature          # Gherkin feature file
  │   ├── step-definitions/
  │   │   └── rudderstack.steps.ts    # Main step definitions
│   └── support/
│       ├── world.ts                 # Custom World class
│       └── hooks.ts                 # Setup and teardown hooks
├── pages/                           # Page Object Model
│   ├── BasePage.ts                  # Base page class
│   ├── LoginPage.ts                 # Login page object
│   ├── DashboardPage.ts             # Dashboard page object
│   └── ConnectionsPage.ts           # Connections page object
├── services/                        # Service layer
│   └── APIService.ts                # API service class
├── scripts/                         # Utility scripts
│   └── run-tests.js                 # Environment-specific test runner
├── screenshots/                     # Test screenshots
├── env.config                       # Environment configuration
├── cucumber.js                      # Cucumber configuration
├── tsconfig.json                    # TypeScript configuration
├── package.json                     # Project dependencies and scripts
└── README.md                        # This file
```

## Features

- **BDD Approach**: Uses Cucumber.js for behavior-driven development
- **Page Object Model**: Clean separation of test logic and page interactions
- **Environment Management**: Support for dev, QA, and production environments
- **TypeScript Support**: Full TypeScript support with proper type checking
- **Playwright Integration**: Leverages Playwright for browser automation
- **Structured Tests**: Organized feature files with clear step definitions

- **Service Layer**: Dedicated API service for HTTP operations
- **HTML Reports**: Generates HTML test reports
- **Screenshot Capture**: Automatic screenshot capture on failures

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Environment Configuration

The project supports multiple environments (dev, QA, production) through the `env.config` file:

```bash
# Switch to different environments
npm run test:dev      # Run tests against development environment
npm run test:qa       # Run tests against QA environment  
npm run test:prod     # Run tests against production environment
```

## Running Tests

### Basic Test Run
```bash
npm test
```

### Environment-Specific Tests
```bash
npm run test:dev      # Development environment
npm run test:qa       # QA environment
npm run test:prod     # Production environment
```

### Generate HTML Report
```bash
npm run test:report
```

### Verbose Output
```bash
npm run test:verbose
```

## Test Scenario

The test covers the following RudderStack workflow:

1. **Login**: Navigate to RudderStack login page and authenticate
2. **Navigation**: Navigate through the dashboard and connections
3. **Data Extraction**: Extract data plane value and key from the UI
4. **API Testing**: Send API requests using the extracted values
5. **Validation**: Verify API responses and UI elements
6. **Status Check**: Check webhook delivery and failure statuses

## Configuration

- **Browser**: Chrome (headless: false for debugging)
- **Viewport**: 1366x768 (standard screen size)
- **Reports**: HTML reports generated in the project root

## Page Object Model

The project implements the Page Object Model pattern for better maintainability:

- **BasePage**: Common functionality for all page objects
- **LoginPage**: Handles login page interactions
- **DashboardPage**: Manages dashboard navigation
- **ConnectionsPage**: Handles connections page operations
- **APIService**: Centralized API operations

## Customization

- Modify `features/rudderstack.feature` to change test scenarios
- Update step definitions in `features/step-definitions/`
- Modify page objects in `pages/` directory
- Update environment configuration in `env.config`
- Adjust browser settings in `features/support/hooks.ts`
- Modify Cucumber configuration in `cucumber.js`

## Troubleshooting

- Ensure all dependencies are installed
- Check that Playwright browsers are installed
- Verify TypeScript compilation with `npx tsc --noEmit`
- Run with verbose output for detailed logging
