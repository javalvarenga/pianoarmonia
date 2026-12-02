# E2E Test Suite Summary - PianoArmonia

This suite validates the core functionality of the PianoArmonia home page and the interactive keyboard.

## Test Cases
- **Home Page Load**: Verifies that the home page loads correctly, the welcome message is visible, and the piano container is present.
- **Keyboard Visibility**: Checks that the piano keys (elements with class `.key`) are rendered on the screen.
- **Keyboard Interaction**: Simulates a click on a piano key to ensure the interactive elements are responsive.

## How to run the tests
The tests are configured to run against a local development server.

1. Start the development server:
   ```bash
   pnpm dev
   ```
2. In a separate terminal, execute the Cypress suite:
   ```bash
   pnpm cypress:run
   ```

## Technical Details
- **Runner**: Cypress
- **Config**: `cypress.config.js` (ESM)
- **Base URL**: `http://localhost:5173`
- **Specs**: `cypress/e2e/home.spec.js`
