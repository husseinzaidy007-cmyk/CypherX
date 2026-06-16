import express, { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

const ADMIN_TAX = 6000; // Fixed admin tax in TSH

// Get all accounts with price including tax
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

    // Add admin tax to price
    const accountsWithTax = accounts.map((account) => ({
      ...account,
      basePrice: account.price,
      adminTax: ADMIN_TAX,
      totalPrice: account.price + ADMIN_TAX,
    }));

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
      accounts: accountsWithTax,
      adminTax: ADMIN_TAX,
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

// Get account details with tax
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
            reviewer: {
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

    res.json({
      ...account,
      basePrice: account.price,
      adminTax: ADMIN_TAX,
      totalPrice: account.price + ADMIN_TAX,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch account' });
  }
});

// Create listing
router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, basePrice, coins, players, screenshots, platform, teamStrength, gpAmount, playerRating } = req.body;

    const account = await prisma.account.create({
      data: {
        title,
        description,
        price: Number(basePrice),
        coins,
        players,
        screenshots,
        platform,
        teamStrength,
        gpAmount,
        playerRating: playerRating ? parseFloat(playerRating) : null,
        sellerId: req.user!.id,
        status: 'pending_review',
      },
    });

    res.status(201).json({
      message: 'Account listing created and pending review',
      account: {
        ...account,
        basePrice: account.price,
        adminTax: ADMIN_TAX,
        totalPrice: account.price + ADMIN_TAX,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create listing' });
  }
});

// Buy account (initiate transaction through admin)
router.post('/:id/buy', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const account = await prisma.account.findUnique({
      where: { id: req.params.id },
    });

    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    if (account.status !== 'approved') {
      return res.status(400).json({ message: 'Account is not available for purchase' });
    }

    // Calculate total price with admin tax
    const totalPrice = account.price + ADMIN_TAX;

    const transaction = await prisma.transaction.create({
      data: {
        accountId: account.id,
        buyerId: req.user!.id,
        sellerId: account.sellerId,
        amount: totalPrice, // Total includes admin tax
        status: 'pending',
      },
    });

    // Create notification for seller
    await prisma.notification.create({
      data: {
        userId: account.sellerId,
        title: 'New Purchase Request',
        message: `Someone wants to buy your account "${account.title}". Total: ${totalPrice.toLocaleString()} TSH (includes 6000 TSH admin tax)`,
        type: 'sale',
        link: `/admin/transactions/${transaction.id}`,
      },
    });

    res.json({
      message: 'Purchase request initiated. Admins will facilitate the transaction.',
      transaction: {
        ...transaction,
        basePrice: account.price,
        adminTax: ADMIN_TAX,
        totalPrice,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to purchase account' });
  }
});

export default router;
