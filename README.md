# GitHub Copilot presentation demo

Use this demo with the PowerPoint deck.

## Suggested flow

1. Open `copilot-demo-buggy-without-context` in VS Code.
2. Run `npm test` to show the intentional failing behavior.
3. Use Ask mode to explain the app and the bug.
4. Use Plan mode with `docs/feature-request.md` without editing.
5. Let Agent mode implement and run tests.
6. Repeat the same flow with `copilot-demo-buggy-with-context` and compare the plan and final answer.

## Commands

```bash
npm test
python -m http.server 5173
```
