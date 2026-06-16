# Deployment Guide

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn
- Git

## Environment Variables

Create `.env.local` file with:

```env
# Database
DATABASE_URL=postgresql://user:password@host:5432/dbname

# JWT
JWT_SECRET=your-very-secret-key-change-in-production
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=production
CLIENT_URL=https://yourdomain.com

# Email (Optional - for notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Admin
ADMIN_EMAIL=admin@yourdomain.com

# Frontend
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

## Installation

### 1. Clone Repository

```bash
git clone <repository-url>
cd efootball-market-hub
```

### 2. Install Dependencies

```bash
npm install
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
```

### 3. Setup Database

```bash
cd backend
npm run prisma:migrate
npm run prisma:generate
cd ..
```

### 4. Build for Production

```bash
npm run build
```

## Local Development

```bash
npm run dev
```

This will start:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Production Deployment

### Using Docker

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: efootball_market
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "5000:5000"
    environment:
      DATABASE_URL: postgresql://postgres:${DB_PASSWORD}@postgres:5432/efootball_market
      JWT_SECRET: ${JWT_SECRET}
      NODE_ENV: production
    depends_on:
      - postgres

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      NEXT_PUBLIC_API_URL: http://localhost:5000/api
    depends_on:
      - backend

volumes:
  postgres_data:
```

### Using Vercel (Frontend) + Render/Railway (Backend)

#### Frontend (Vercel)
1. Push to GitHub
2. Connect repository to Vercel
3. Set environment variable: `NEXT_PUBLIC_API_URL`
4. Deploy

#### Backend (Render)
1. Create new PostgreSQL database
2. Create new Web Service
3. Connect GitHub repository
4. Set environment variables
5. Deploy

## Key Features

### Admin Tax System
- Fixed 6,000 TSH fee on all transactions
- Added transparently to listing prices
- Collected by admin for platform maintenance

### Admin-Only Chat
- All communication between buyers and sellers routes through admin
- Admins facilitate all transactions
- Prevents direct contact
- Better fraud protection

### Account Approval System
- All listings require admin approval
- Admins can view detailed submission information
- Approve or reject with reasons

### Transaction Management
- Admin manages all payment processing
- Transaction status tracking
- Account credential delivery via admin

## API Documentation

### Authentication

**POST** `/api/auth/register`
```json
{
  "email": "user@example.com",
  "password": "password123",
  "username": "username"
}
```

**POST** `/api/auth/login`
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Accounts

**GET** `/api/accounts` - List all approved accounts
**POST** `/api/accounts` - Create new listing (auth required)
**GET** `/api/accounts/:id` - Get account details
**POST** `/api/accounts/:id/buy` - Initiate purchase (auth required)

### Admin Routes (Admin only)

**GET** `/api/admin/dashboard` - Dashboard statistics
**GET** `/api/admin/submissions` - Pending submissions
**POST** `/api/admin/submissions/:id/approve` - Approve listing
**POST** `/api/admin/submissions/:id/reject` - Reject listing

### Chat (Admin)

**GET** `/api/admin/chats` - List user chats
**GET** `/api/admin/chats/:userId/messages` - Get chat history
**POST** `/api/admin/chats/:userId/send` - Send message to user

### Chat (Users)

**GET** `/api/chat/history/admin` - Get chat history with admin
**POST** `/api/chat/send-to-admin` - Send message to admin

## Monitoring

### Logs
- Backend logs to console (configure Winston for file logging)
- Check transaction status in admin dashboard
- Monitor admin chat interactions

### Database
- Regular backups recommended
- Monitor disk space
- Index optimization for large datasets

## Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Use strong database passwords
- [ ] Enable HTTPS/SSL
- [ ] Set up rate limiting
- [ ] Implement CORS properly
- [ ] Regular security audits
- [ ] Monitor for suspicious activity
- [ ] Backup database regularly
- [ ] Keep dependencies updated

## Troubleshooting

### Database Connection Error
```bash
# Test connection
psql postgresql://user:password@host:5432/dbname
```

### Migration Issues
```bash
cd backend
npm run prisma:migrate reset  # ⚠️ WARNING: Deletes all data
```

### Build Errors
```bash
rm -rf node_modules
npm install
npm run build
```

## Support

For issues or questions, contact: admin@yourdomain.com
