# Cypress E2E Suite Summary - Chord Selector

## Overview
This suite verifies that the chord selector functionality in PianoArmonia works correctly, ensuring that selecting a chord updates the application state and displays consistent information to the user.

## Test Cases
- **Chord Selection Flow**: 
  - **Spec**: `cypress/e2e/chordSelector.cy.js`
  - **Validates**:
    - Page loads correctly.
    - The chord selector is visible and interactable.
    - Selecting an option updates the value of the selector.
    - The selector container is visible throughout the process.

## Execution Command
To run the E2E tests, ensure the development server is running (`pnpm dev`) and execute:
```bash
pnpm cypress:run
```
