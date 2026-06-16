import express, { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Get all news
router.get('/', async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const news = await prisma.news.findMany({
      skip,
      take: Number(limit),
      orderBy: { publishedAt: 'desc' },
      include: {
        author: {
          select: { id: true, username: true },
        },
      },
    });

    const total = await prisma.news.count();

    res.json({
      news,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch news' });
  }
});

// Get news details
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const news = await prisma.news.findUnique({
      where: { id: req.params.id },
      include: {
        author: {
          select: { id: true, username: true },
        },
      },
    });

    if (!news) {
      return res.status(404).json({ message: 'News not found' });
    }

    res.json(news);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch news' });
  }
});

export default router;
