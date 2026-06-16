import express, { Router, Request, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { PrismaClient } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

const router = Router();
const prisma = new PrismaClient();

// Get chat history
router.get('/history/:userId', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { senderId: req.user!.id, recipientId: req.params.userId },
          { senderId: req.params.userId, recipientId: req.user!.id },
        ],
      },
      orderBy: { createdAt: 'asc' },
      include: {
        sender: {
          select: { id: true, username: true },
        },
      },
    });

    res.json({ messages });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch chat history' });
  }
});

// Send message
router.post('/send', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { recipientId, content } = req.body;

    const message = await prisma.message.create({
      data: {
        id: uuidv4(),
        senderId: req.user!.id,
        recipientId,
        content,
        read: false,
      },
      include: {
        sender: {
          select: { id: true, username: true },
        },
      },
    });

    res.status(201).json({
      message: 'Message sent',
      data: message,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to send message' });
  }
});

// Mark messages as read
router.post('/mark-read', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.body;

    await prisma.message.updateMany({
      where: {
        recipientId: req.user!.id,
        senderId: userId,
      },
      data: { read: true },
    });

    res.json({ message: 'Messages marked as read' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to mark messages' });
  }
});

export default router;
