import express from 'express';
import prisma from '../lib/prisma';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = express.Router();

// Protected: Get current user profile
router.get('/me', requireAuth, async (req: AuthRequest, res) => {
  const userId = req.user!.id;
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, email: true, name: true, image: true, role: true } });
  res.json({ user });
});

// Carbon entries CRUD
router.post('/carbon', requireAuth, async (req: AuthRequest, res) => {
  const userId = req.user!.id;
  const { category, amount, unit = 'kg', date = new Date(), description, source } = req.body;
  try {
    const entry = await prisma.carbonFootprint.create({ data: { userId, category, amount: Number(amount), unit, date: new Date(date), description, source } });
    res.json({ entry });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/carbon', requireAuth, async (req: AuthRequest, res) => {
  const userId = req.user!.id;
  const entries = await prisma.carbonFootprint.findMany({ where: { userId }, orderBy: { date: 'desc' } });
  res.json({ entries });
});

router.get('/offsets', requireAuth, async (_, res) => {
  const projects = await prisma.offsetProject.findMany();
  res.json({ projects });
});

router.post('/offsets/purchase', requireAuth, async (req: AuthRequest, res) => {
  const userId = req.user!.id;
  const { projectId, amount } = req.body;
  try {
    const project = await prisma.offsetProject.findUnique({ where: { id: projectId } });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    const cost = Number(amount) * Number(project.pricePerTon);
    const offset = await prisma.carbonOffset.create({ data: { userId, projectId, amount: Number(amount), cost } });
    await prisma.offsetProject.update({ where: { id: projectId }, data: { totalPurchased: { increment: Number(amount) } } });
    res.json({ offset });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;


