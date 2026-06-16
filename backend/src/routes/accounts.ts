import express, { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

// Get all accounts
router.get('/', async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 12, sort = 'latest', minPrice = 0, maxPrice = 10000 } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const accounts = await prisma.account.findMany({
      where: {
        status: 'approved',
        price: {
          gte: Number(minPrice),
          lte: Number(maxPrice),
        },
      },
      skip,
      take: Number(limit),
      orderBy: {
        createdAt: sort === 'latest' ? 'desc' : 'asc',
      },
      include: {
        seller: {
          select: {
            id: true,
            username: true,
            rating: true,
          },
        },
      },
    });

    const total = await prisma.account.count({
      where: {
        status: 'approved',
        price: {
          gte: Number(minPrice),
          lte: Number(maxPrice),
        },
      },
    });

    res.json({
      accounts,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch accounts' });
  }
});

// Get account details
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const account = await prisma.account.findUnique({
      where: { id: req.params.id },
      include: {
        seller: {
          select: {
            id: true,
            username: true,
            rating: true,
            totalSales: true,
          },
        },
        reviews: {
          include: {
            buyer: {
              select: {
                username: true,
              },
            },
          },
        },
      },
    });

    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    res.json(account);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch account' });
  }
});

// Create listing
router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, price, coins, players, screenshots } = req.body;

    const account = await prisma.account.create({
      data: {
        title,
        description,
        price: Number(price),
        coins,
        players,
        screenshots,
        sellerId: req.user!.id,
        status: 'pending_review',
      },
    });

    res.status(201).json({
      message: 'Account listing created and pending review',
      account,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create listing' });
  }
});

// Buy account
router.post('/:id/buy', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const account = await prisma.account.findUnique({
      where: { id: req.params.id },
    });

    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    const transaction = await prisma.transaction.create({
      data: {
        accountId: account.id,
        buyerId: req.user!.id,
        sellerId: account.sellerId,
        amount: account.price,
        status: 'pending',
      },
    });

    res.json({
      message: 'Purchase initiated',
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to purchase account' });
  }
});

export default router;
