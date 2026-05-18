import test from 'node:test';
import assert from 'node:assert/strict';

function toggleLikeBuggyApp(tasks, taskId) {
  return tasks.filter(task => task.id !== taskId);
}

function summarize(tasks) {
  return {
    open: tasks.filter(task => !task.done).length,
    done: tasks.filter(task => task.done).length,
    budget: tasks.reduce((sum, task) => sum + task.budget, 0)
  };
}

test('demo bug: toggling should preserve the task and only change done state', () => {
  const original = [
    { id: 1, title: 'A', done: false, budget: 100 },
    { id: 2, title: 'B', done: true, budget: 50 }
  ];

  const next = toggleLikeBuggyApp(original, 1);

  assert.equal(next.length, 2, 'task should still exist after toggling');
  assert.equal(next.find(task => task.id === 1)?.done, true);
});

test('summary counts visible tasks and budget', () => {
  const tasks = [
    { id: 1, done: false, budget: 100 },
    { id: 2, done: true, budget: 50 }
  ];

  assert.deepEqual(summarize(tasks), { open: 1, done: 1, budget: 150 });
});
