import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

// Simple in-memory store — works without MongoDB
const projects: Record<string, any> = {};

router.post('/', asyncHandler(async (req, res) => {
  const project = {
    ...req.body,
    _id: uuidv4(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  projects[project._id] = project;
  res.status(201).json({ success: true, data: project });
}));

router.get('/', asyncHandler(async (req, res) => {
  const list = Object.values(projects).sort(
    (a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  res.json({ success: true, data: list });
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const project = projects[req.params.id];
  if (!project) return res.status(404).json({ success: false, error: { message: 'Project not found' } });
  res.json({ success: true, data: project });
}));

router.put('/:id', asyncHandler(async (req, res) => {
  if (!projects[req.params.id]) return res.status(404).json({ success: false, error: { message: 'Project not found' } });
  projects[req.params.id] = { ...projects[req.params.id], ...req.body, updatedAt: new Date().toISOString() };
  res.json({ success: true, data: projects[req.params.id] });
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  if (!projects[req.params.id]) return res.status(404).json({ success: false, error: { message: 'Project not found' } });
  delete projects[req.params.id];
  res.json({ success: true, message: 'Project deleted successfully' });
}));

export { router as projectRoutes };
