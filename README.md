# eFootball Market Hub

A modern, secure, mobile-first web application for buying, selling, and exchanging eFootball accounts.

## Features

### User Features
- 🏠 Modern Home Page with featured accounts and trending items
- 🔐 Secure user authentication and profile management
- 🛒 Advanced marketplace with filtering and search
- 💰 Sell your accounts with easy submission system
- 💬 Real-time chat with admins and sellers
- ⭐ Reviews and ratings system
- 📱 Mobile-first responsive design
- 🌙 Dark/Light mode toggle
- 🌍 Multi-language support

### Admin Features
- 📊 Comprehensive admin dashboard
- 📥 Admin inbox for account submissions
- 👥 User management
- 📈 Analytics and statistics
- 🔐 Login tracking and security logs
- 💬 Live chat with users
- 📰 News and stats center management
- 🎯 Premium features management

### Security
- JWT authentication
- Email verification
- Two-factor authentication for admins
- Anti-spam protection
- Fraud reporting system
- Secure file uploads

## Tech Stack

### Frontend
- Next.js 14
- React 18
- TailwindCSS
- Zustand (State Management)
- Socket.io (Real-time chat)
- TypeScript

### Backend
- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JWT
- Socket.io
- Multer (File uploads)

## Project Structure

```
├── frontend/          # Next.js frontend application
├── backend/           # Express.js backend API
├── database/          # Database schema and migrations
└── docs/              # Documentation
```

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repo-url>
cd efootball-market-hub
```

2. Install dependencies:
```bash
npm install
```

3. Setup environment variables:
```bash
cp .env.example .env.local
```

4. Setup database:
```bash
cd backend
npm run prisma:migrate
```

5. Run development servers:
```bash
npm run dev
```

Frontend: http://localhost:3000
Backend API: http://localhost:5000

## Documentation

See `/docs` for detailed documentation on:
- API endpoints
- Database schema
- Authentication flow
- Deployment instructions

## License

MIT
