import { Router, type Request, type Response } from 'express';
import { initialItems, type TaskItem } from '../data.js';

const router = Router();
const items: TaskItem[] = initialItems.map((item) => ({ ...item }));
let nextId = items.length + 1;

router.get('/', (_req: Request, res: Response) => {
  res.json({ count: items.length, items });
});

router.get('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const found = items.find((item) => item.id === id);
  if (!found) {
    res.status(404).json({ error: 'Item not found' });
    return;
  }
  res.json(found);
});

router.post('/', (req: Request, res: Response) => {
  const body = req.body as { title?: unknown; category?: unknown; done?: unknown } | undefined;
  const title = typeof body?.title === 'string' ? body.title.trim() : '';
  const category = typeof body?.category === 'string' && body.category.trim() ? body.category.trim() : 'general';
  if (!title) {
    res.status(400).json({ error: 'Field "title" is required' });
    return;
  }
  const created: TaskItem = { id: nextId++, title, category, done: Boolean(body?.done) };
  items.push(created);
  res.status(201).json(created);
});

router.patch('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const found = items.find((item) => item.id === id);
  if (!found) {
    res.status(404).json({ error: 'Item not found' });
    return;
  }
  const body = req.body as { title?: unknown; done?: unknown } | undefined;
  if (typeof body?.title === 'string' && body.title.trim()) {
    found.title = body.title.trim();
  }
  if (typeof body?.done === 'boolean') {
    found.done = body.done;
  }
  res.json(found);
});

router.delete('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const idx = items.findIndex((item) => item.id === id);
  if (idx === -1) {
    res.status(404).json({ error: 'Item not found' });
    return;
  }
  const [removed] = items.splice(idx, 1);
  res.json({ deleted: removed });
});

export default router;
