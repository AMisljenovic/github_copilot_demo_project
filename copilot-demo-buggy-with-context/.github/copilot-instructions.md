# Copilot repository instructions

This repository is a vanilla JavaScript demo application. Follow these rules for every change:

- Do not add frameworks, bundlers, or runtime dependencies.
- Keep the existing task data shape: `{ id, title, category, estimateHours, budget, done }`.
- Prefer small pure functions for filtering, summarizing, and task updates so behavior can be tested without a browser.
- Use accessible labels for every form control.
- Update or add Node `node:test` tests for every behavior change.
- Run `npm test` after implementation and mention the result in your response.
- Keep changes minimal and easy to review for a live presentation.
