import { demoTasks } from './tasks.mjs';

const key = 'northstar-task-board-v1';

function list() {
  const saved = localStorage.getItem(key);
  if (saved === null) return structuredClone(demoTasks);
  const tasks = JSON.parse(saved);
  if (!Array.isArray(tasks)) throw new Error('Stored board data is invalid.');
  return tasks;
}

export const storage = {
  label: 'Browser storage',
  shared: false,
  description: 'Tasks are saved in this browser only. They are not shared.',
  list,
  async save(task, id) {
    const tasks = list();
    const index = id ? tasks.findIndex(entry => entry.id === id) : -1;
    if (id && index === -1) throw new Error('This task no longer exists. Close the editor and refresh the page.');
    const saved = { id: id ?? crypto.randomUUID(), ...task };
    if (index === -1) tasks.push(saved);
    else tasks[index] = saved;
    localStorage.setItem(key, JSON.stringify(tasks));
    return saved;
  },
  async remove(id) {
    localStorage.setItem(key, JSON.stringify(list().filter(task => task.id !== id)));
  },
};
