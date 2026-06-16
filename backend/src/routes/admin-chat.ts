import express, { Router, Request, Response } from 'express';
import { authMiddleware, adminMiddleware, AuthRequest } from '../middleware/auth';
import { PrismaClient } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

const router = Router();
const prisma = new PrismaClient();

const ADMIN_TAX = 6000; // Fixed admin tax in TSH

// Get admin chats (only admin can access)
router.get('/', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const chats = await prisma.message.groupBy({
      by: ['senderId'],
      where: {
        OR: [
          { recipientId: req.user!.id },
          { senderId: { in: [] } }, // Admin receives all messages
        ],
      },
      _count: true,
    });

    const chatDetails = await Promise.all(
      chats.map(async (chat) => {
        const user = await prisma.user.findUnique({
          where: { id: chat.senderId },
          select: { username: true, role: true },
        });

        const lastMessage = await prisma.message.findFirst({
          where: { senderId: chat.senderId },
          orderBy: { createdAt: 'desc' },
          select: { content: true },
        });

        const unread = await prisma.message.count({
          where: {
            senderId: chat.senderId,
            recipientId: req.user!.id,
            read: false,
          },
        });

        return {
          id: chat.senderId,
          username: user?.username || 'Unknown',
          userRole: user?.role || 'user',
          lastMessage: lastMessage?.content || 'No messages',
          unread,
        };
      })
    );

    res.json({ chats: chatDetails });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch chats' });
  }
});

// Get messages in a chat (only admin can access)
router.get('/:userId/messages', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { senderId: req.params.userId, recipientId: req.user!.id },
          { senderId: req.user!.id, recipientId: req.params.userId },
        ],
      },
      orderBy: { createdAt: 'asc' },
      include: {
        sender: {
          select: { id: true, username: true, role: true },
        },
      },
    });

    // Mark messages as read
    await prisma.message.updateMany({
      where: {
        senderId: req.params.userId,
        recipientId: req.user!.id,
      },
      data: { read: true },
    });

    const formattedMessages = messages.map((msg) => ({
      id: msg.id,
      content: msg.content,
      senderRole: msg.sender.role,
      timestamp: msg.createdAt.toLocaleString(),
    }));

    res.json({ messages: formattedMessages });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch messages' });
  }
});

// Send message as admin to user (only admin can send)
router.post('/:userId/send', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { content } = req.body;

    const message = await prisma.message.create({
      data: {
        id: uuidv4(),
        senderId: req.user!.id,
        recipientId: req.params.userId,
        content,
        read: false,
      },
      include: {
        sender: {
          select: { id: true, username: true, role: true },
        },
      },
    });

    res.status(201).json({
      message: 'Message sent',
      data: {
        id: message.id,
        content: message.content,
        senderRole: message.sender.role,
        timestamp: message.createdAt.toLocaleString(),
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to send message' });
  }
});

// Users can send messages to admin only
router.post('/send-to-admin', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { content } = req.body;

    // Find any admin user
    const admin = await prisma.user.findFirst({
      where: { role: 'admin' },
    });

    if (!admin) {
      return res.status(404).json({ message: 'No admin available' });
    }

    const message = await prisma.message.create({
      data: {
        id: uuidv4(),
        senderId: req.user!.id,
        recipientId: admin.id,
        content,
        read: false,
      },
      include: {
        sender: {
          select: { id: true, username: true, role: true },
        },
      },
    });

    res.status(201).json({
      message: 'Message sent to admin',
      data: {
        id: message.id,
        content: message.content,
        senderRole: message.sender.role,
        timestamp: message.createdAt.toLocaleString(),
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to send message' });
  }
});

// Get chat history with admin (for regular users)
router.get('/history/admin', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    // Find any admin user
    const admin = await prisma.user.findFirst({
      where: { role: 'admin' },
    });

    if (!admin) {
      return res.json({ messages: [] });
    }

    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { senderId: req.user!.id, recipientId: admin.id },
          { senderId: admin.id, recipientId: req.user!.id },
        ],
      },
      orderBy: { createdAt: 'asc' },
      include: {
        sender: {
          select: { id: true, username: true, role: true },
        },
      },
    });

    const formattedMessages = messages.map((msg) => ({
      id: msg.id,
      content: msg.content,
      senderRole: msg.sender.role,
      isOwn: msg.senderId === req.user!.id,
      timestamp: msg.createdAt.toLocaleString(),
    }));

    res.json({ messages: formattedMessages });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch chat history' });
  }
});

export default router;
