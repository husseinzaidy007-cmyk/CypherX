import express, { Router, Request, Response } from 'express';
import { authMiddleware, adminMiddleware, AuthRequest } from '../middleware/auth';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Get admin dashboard
router.get('/dashboard', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalListings = await prisma.account.count({ where: { status: 'approved' } });
    const totalSold = await prisma.transaction.count({ where: { status: 'completed' } });
    const totalRevenue = await prisma.transaction.aggregate({
      where: { status: 'completed' },
      _sum: { amount: true },
    });

    res.json({
      stats: {
        totalUsers,
        totalListings,
        totalSold,
        totalRevenue: totalRevenue._sum?.amount || 0,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch dashboard data' });
  }
});

// Get pending submissions
router.get('/submissions', authMiddleware, adminMiddleware, async (req: Request, res: Response) => {
  try {
    const submissions = await prisma.account.findMany({
      where: { status: 'pending_review' },
      include: {
        seller: {
          select: { id: true, username: true, email: true },
        },
      },
    });

    res.json({ submissions });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch submissions' });
  }
});

// Approve listing
router.post('/submissions/:id/approve', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const account = await prisma.account.update({
      where: { id: req.params.id },
      data: { status: 'approved' },
    });

    res.json({
      message: 'Account approved',
      account,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to approve listing' });
  }
});

// Reject listing
router.post('/submissions/:id/reject', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { reason } = req.body;

    const account = await prisma.account.update({
      where: { id: req.params.id },
      data: {
        status: 'rejected',
        rejectionReason: reason,
      },
    });

    res.json({
      message: 'Account rejected',
      account,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to reject listing' });
  }
});

// Get admin login logs
router.get('/logs/logins', authMiddleware, adminMiddleware, async (req: Request, res: Response) => {
  try {
    const logs = await prisma.adminLog.findMany({
      where: { action: 'login' },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });

    res.json({ logs });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch logs' });
  }
});

export default router;
