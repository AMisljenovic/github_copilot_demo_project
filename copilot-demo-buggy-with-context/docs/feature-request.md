# Feature request: filterable task dashboard

The Task Budget Board should support a simple manager workflow:

1. Existing search by title must continue working.
2. Add a status filter with options: All, Open, Done.
3. Add a category filter generated from the current task data.
4. The summary cards must reflect only visible tasks after all filters are applied.
5. Fix the current toggle behavior: checking a task should toggle `done`, not remove the task.
6. Keep the app as vanilla JavaScript. Do not add a framework or runtime dependency.
7. Preserve the task data shape because another internal script depends on it.
8. Add or update tests so the toggle bug and the new filter logic are covered.

Manual acceptance check:
- Start the app.
- Search for "invoice".
- Set status to Open.
- Set category to finance.
- Toggle the visible task to Done.
- The task remains visible only when status is All or Done, and the summary updates correctly.
