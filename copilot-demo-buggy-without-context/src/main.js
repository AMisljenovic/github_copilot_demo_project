import { initialTasks } from './tasks.js';

const STORAGE_KEY = 'copilot-demo-tasks';
let tasks = loadTasks();

const taskList = document.querySelector('#taskList');
const searchInput = document.querySelector('#taskSearch');
const resetButton = document.querySelector('#resetButton');
const openCount = document.querySelector('#openCount');
const doneCount = document.querySelector('#doneCount');
const totalBudget = document.querySelector('#totalBudget');

searchInput.addEventListener('input', render);
resetButton.addEventListener('click', () => {
  tasks = structuredClone(initialTasks);
  saveTasks();
  render();
});

function loadTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : structuredClone(initialTasks);
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getVisibleTasks() {
  const query = searchInput.value.trim().toLowerCase();
  return tasks.filter(task => task.title.toLowerCase().includes(query));
}

function toggleTask(taskId) {
  // Intentional bug for the demo: this removes the task instead of toggling done.
  // Copilot should discover this through tests and app behavior.
  tasks = tasks.filter(task => task.id !== taskId);
  saveTasks();
  render();
}

function renderSummary(visibleTasks) {
  const open = visibleTasks.filter(task => !task.done).length;
  const done = visibleTasks.filter(task => task.done).length;
  const budget = visibleTasks.reduce((sum, task) => sum + task.budget, 0);

  openCount.textContent = String(open);
  doneCount.textContent = String(done);
  totalBudget.textContent = `€${budget}`;
}

function renderTasks(visibleTasks) {
  taskList.innerHTML = '';
  for (const task of visibleTasks) {
    const item = document.createElement('li');
    item.className = task.done ? 'done' : '';
    item.innerHTML = `
      <input type="checkbox" ${task.done ? 'checked' : ''} aria-label="Toggle ${task.title}" />
      <div>
        <div class="task-title">${task.title}</div>
        <div class="task-meta">${task.estimateHours}h estimate · €${task.budget}</div>
      </div>
      <span class="category">${task.category}</span>
    `;
    item.querySelector('input').addEventListener('change', () => toggleTask(task.id));
    taskList.appendChild(item);
  }
}

function render() {
  const visibleTasks = getVisibleTasks();
  renderSummary(visibleTasks);
  renderTasks(visibleTasks);
}

render();
export { getVisibleTasks, toggleTask, renderSummary };
