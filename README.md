# Zepto E-commerce Testing with Playwright & TypeScript

Converted from Java Selenium + TestNG to Playwright with TypeScript.

## Project Structure

- **src/pages**: Page Object Model classes
- **src/locators**: Element locators
- **src/utils**: Utility classes
- **tests**: Test files organized by feature
- **playwright.config.ts**: Playwright configuration

## Setup

```bash
npm install
npx playwright install
```

## Run Tests

```bash
npm test                # All tests
npm run test:headed     # With browser UI
npm run test:debug      # Debug mode
npm run report          # View report
```

## Test Coverage

- **Login Tests**: Phone validation, button states, OTP verification
- **Search Tests**: Product search and cart functionality  
- **Address Tests**: Location input and selection
- **Category Tests**: Category existence verification

## Key Features

- Multi-browser testing (Chrome, Firefox, Safari)
- Screenshot capture on failures
- Parallel test execution
- Built-in HTML reporting
- TypeScript for type safety