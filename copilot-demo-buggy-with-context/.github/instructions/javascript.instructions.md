---
applyTo: "src/**/*.js,test/**/*.js"
---

# JavaScript instructions

- Use ES modules.
- Keep DOM code in `src/main.js` thin; extract business logic into named functions when useful.
- Do not mutate task objects in place unless the change is local and obvious.
- Prefer descriptive function names such as `filterTasks`, `toggleTaskDone`, and `summarizeTasks`.
