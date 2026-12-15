import { Router } from 'express';
import { initialItems } from '../data.js';

const router = Router();
const items = initialItems.map((item) => ({ ...item }));
let nextId = items.length + 1;

router.get('/', (_req, res) => {
  res.json({ count: items.length, items });
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const found = items.find((item) => item.id === id);
  if (!found) {
    return res.status(404).json({ error: 'Item not found' });
  }
  return res.json(found);
});

router.post('/', (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  const category = typeof req.body?.category === 'string' ? req.body.category.trim() : 'general';
  if (!title) {
    return res.status(400).json({ error: 'Field "title" is required' });
  }
  const created = { id: nextId++, title, category, done: Boolean(req.body?.done) };
  items.push(created);
  return res.status(201).json(created);
});

router.patch('/:id', (req, res) => {
  const id = Number(req.params.id);
  const found = items.find((item) => item.id === id);
  if (!found) {
    return res.status(404).json({ error: 'Item not found' });
  }
  if (typeof req.body?.title === 'string' && req.body.title.trim()) {
    found.title = req.body.title.trim();
  }
  if (typeof req.body?.done === 'boolean') {
    found.done = req.body.done;
  }
  return res.json(found);
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = items.findIndex((item) => item.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  const [removed] = items.splice(idx, 1);
  return res.json({ deleted: removed });
});

export default router;
