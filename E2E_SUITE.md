# Cypress E2E Test Suite - PianoArmonia

This suite validates the critical path of the PianoArmonia application, focusing on the interactive piano keyboard.

## Test Cases

### 1. Home Page & Piano Interaction (`cypress/e2e/home.spec.ts`)
- **Scenario**: The user lands on the home page and interacts with the piano.
- **Validations**:
    - The application loads the root URL (`/`).
    - The `.piano-container` and `.realistic-piano-wrapper` elements are visible.
    - A piano key (button) is clickable and interactable.
    - Initial loading state of the soundfont is handled (appears and then disappears).

## Execution

To run the tests in headless mode:
```bash
pnpm cypress:run
```

To open the Cypress Test Runner (GUI):
```bash
pnpm cypress:open
```

*Note: The application must be running on `http://localhost:5173` for these tests to pass.*
