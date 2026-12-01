import assert from 'node:assert/strict';
import test from 'node:test';
import { storage } from '../public/storage.mjs';
import { taskFields } from '../public/tasks.mjs';

test('preserves local edits and deletions instead of restoring the seed', async () => {
  const saved = new Map();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: { getItem: key => saved.get(key) ?? null, setItem: (key, value) => saved.set(key, value) },
  });
  assert.equal(storage.list().length, 5);
  const task = await storage.save({ title: 'Test card', notes: '', column: 'todo' });
  await storage.save({ ...task, column: 'done' }, task.id);
  assert.equal(storage.list().find(entry => entry.id === task.id).column, 'done');
  for (const { id } of storage.list()) await storage.remove(id);
  assert.deepEqual(storage.list(), []);
});

test('validates input and returns only editable fields', () => {
  assert.throws(() => taskFields({ title: ' ', notes: '', column: 'done' }));
  assert.throws(() => taskFields({ title: 'A', notes: '', column: 'unknown' }));
  assert.deepEqual(taskFields({ title: ' A ', notes: '', column: 'done', id: 'ignored' }),
    { title: 'A', notes: '', column: 'done' });
});
