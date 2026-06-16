'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Star, MapPin, Users } from 'lucide-react';

const featuredAccounts = [
  {
    id: 1,
    name: 'Elite Squad Bundle',
    price: '$299',
    rating: 4.9,
    reviews: 128,
    coins: '50M',
    team: 'Dream Team',
    image: 'https://via.placeholder.com/300x200/0ea5e9/ffffff?text=Account+1',
    seller: 'ProPlayer123',
    badge: 'Trusted Seller',
  },
  {
    id: 2,
    name: 'Legend Account',
    price: '$199',
    rating: 4.8,
    reviews: 95,
    coins: '30M',
    team: 'Champions',
    image: 'https://via.placeholder.com/300x200/06b6d4/ffffff?text=Account+2',
    seller: 'TopTrader',
    badge: 'Premium',
  },
  {
    id: 3,
    name: 'Golden Striker Pack',
    price: '$399',
    rating: 5.0,
    reviews: 212,
    coins: '100M',
    team: 'All-Star',
    image: 'https://via.placeholder.com/300x200/10b981/ffffff?text=Account+3',
    seller: 'EliteHub',
    badge: 'Featured',
  },
  {
    id: 4,
    name: 'Starter Pack',
    price: '$99',
    rating: 4.7,
    reviews: 54,
    coins: '10M',
    team: 'Beginner',
    image: 'https://via.placeholder.com/300x200/f59e0b/ffffff?text=Account+4',
    seller: 'NewPlayer',
    badge: 'Budget',
  },
];

export default function FeaturedAccounts() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Featured Accounts</h2>
        <p className="text-slate-400 text-lg">Handpicked premium accounts verified by our team</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuredAccounts.map((account) => (
          <Link
            key={account.id}
            href={`/marketplace/${account.id}`}
            className="card overflow-hidden hover:scale-105 transition duration-300 cursor-pointer group"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden bg-slate-800">
              <img
                src={account.image}
                alt={account.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
              />
              <div className="absolute top-3 right-3 bg-gold/20 text-gold px-3 py-1 rounded-full text-xs font-semibold">
                {account.badge}
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2 group-hover:text-primary-400 transition">
                {account.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  <Star size={16} className="text-gold fill-gold" />
                  <span className="font-semibold">{account.rating}</span>
                </div>
                <span className="text-slate-500 text-sm">({account.reviews})</span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-2 mb-4 text-sm text-slate-400">
                <div>
                  <p className="text-xs text-slate-500">Coins</p>
                  <p className="font-semibold text-white">{account.coins}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Team</p>
                  <p className="font-semibold text-white">{account.team}</p>
                </div>
              </div>

              {/* Seller */}
              <p className="text-xs text-slate-500 mb-4">by {account.seller}</p>

              {/* Price & Button */}
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gold">{account.price}</span>
                <button className="btn-gradient px-3 py-2 rounded text-sm font-semibold hover:opacity-90 transition">
                  View
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          href="/marketplace"
          className="inline-block btn-gradient px-8 py-3 rounded-lg font-semibold hover:scale-105 transition"
        >
          Browse All Accounts →
        </Link>
      </div>
    </section>
  );
}
