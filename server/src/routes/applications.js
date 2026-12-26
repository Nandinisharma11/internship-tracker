import { Router } from 'express';
import mongoose from 'mongoose';
import Application, { STATUSES } from '../models/Application.js';

const router = Router();
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const fail = (status, message) => Object.assign(new Error(message), { status });

router.param('id', (req, res, next, id) =>
  next(mongoose.isValidObjectId(id) ? undefined : fail(400, 'Invalid application id'))
);

router.get('/', async (req, res) => {
  const { status, search } = req.query;
  const filter = {};
  if (status) {
    if (!STATUSES.includes(status)) throw fail(400, 'Unknown status');
    filter.status = status;
  }
  if (search) {
    const match = new RegExp(escapeRegex(String(search)), 'i');
    filter.$or = [{ company: match }, { role: match }];
  }
  res.json(await Application.find(filter).sort({ createdAt: -1 }));
});

router.post('/', async (req, res) => {
  res.status(201).json(await Application.create(req.body ?? {}));
});

router.patch('/:id', async (req, res) => {
  const updated = await Application.findByIdAndUpdate(req.params.id, req.body ?? {}, {
    new: true,
    runValidators: true,
  });
  if (!updated) throw fail(404, 'Application not found');
  res.json(updated);
});

router.delete('/:id', async (req, res) => {
  const deleted = await Application.findByIdAndDelete(req.params.id);
  if (!deleted) throw fail(404, 'Application not found');
  res.status(204).end();
});

export default router;
