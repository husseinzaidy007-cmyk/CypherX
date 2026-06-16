'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, Star, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

const ADMIN_TAX = 6000; // 6000 TSH

interface Account {
  id: string;
  title: string;
  price: number;
  rating: number;
  reviews: number;
  coins: string;
  team: string;
  image: string;
  seller: { username: string; rating: number };
}

export default function MarketplacePage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 10000,
    platform: 'all',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch accounts
    setLoading(false);
  }, [filters]);

  const calculateTotalPrice = (price: number) => {
    return price + ADMIN_TAX;
  };

  return (
    <div className="min-h-screen bg-dark py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Marketplace</h1>
          <p className="text-slate-400 text-lg">Browse and purchase premium eFootball accounts</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-20">
              <h2 className="font-bold text-lg mb-6 flex items-center gap-2">
                <Filter size={20} /> Filters
              </h2>

              <div className="space-y-6">
                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium mb-3">Price Range (TSH)</label>
                  <div className="space-y-3">
                    <div>
                      <input
                        type="range"
                        min="0"
                        max="10000"
                        value={filters.minPrice}
                        onChange={(e) =>
                          setFilters({ ...filters, minPrice: Number(e.target.value) })
                        }
                        className="w-full"
                      />
                      <p className="text-sm text-slate-400">Min: {filters.minPrice}</p>
                    </div>
                    <div>
                      <input
                        type="range"
                        min="0"
                        max="10000"
                        value={filters.maxPrice}
                        onChange={(e) =>
                          setFilters({ ...filters, maxPrice: Number(e.target.value) })
                        }
                        className="w-full"
                      />
                      <p className="text-sm text-slate-400">Max: {filters.maxPrice}</p>
                    </div>
                  </div>
                </div>

                {/* Platform */}
                <div>
                  <label className="block text-sm font-medium mb-3">Platform</label>
                  <div className="space-y-2">
                    {['all', 'PC', 'PS4', 'PS5', 'Xbox'].map((platform) => (
                      <label key={platform} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="platform"
                          value={platform}
                          checked={filters.platform === platform}
                          onChange={(e) =>
                            setFilters({ ...filters, platform: e.target.value })
                          }
                          className="w-4 h-4"
                        />
                        <span className="capitalize">{platform}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button className="w-full btn-gradient py-2 rounded-lg font-semibold">
                  Apply Filters
                </button>
              </div>
            </div>
          </div>

          {/* Accounts Grid */}
          <div className="lg:col-span-3">
            {/* Search Bar */}
            <div className="mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-3 text-slate-500" size={20} />
                <input
                  type="text"
                  placeholder="Search accounts..."
                  className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-primary-500"
                />
              </div>
            </div>

            {/* Accounts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  id: '1',
                  title: 'Elite Squad Bundle',
                  price: 299,
                  rating: 4.9,
                  reviews: 128,
                  coins: '50M',
                  team: 'Dream Team',
                  image: 'https://via.placeholder.com/300x200/0ea5e9/ffffff?text=Account+1',
                  seller: { username: 'ProPlayer123', rating: 4.8 },
                },
                {
                  id: '2',
                  title: 'Legend Account',
                  price: 199,
                  rating: 4.8,
                  reviews: 95,
                  coins: '30M',
                  team: 'Champions',
                  image: 'https://via.placeholder.com/300x200/06b6d4/ffffff?text=Account+2',
                  seller: { username: 'TopTrader', rating: 4.7 },
                },
              ].map((account) => {
                const totalPrice = calculateTotalPrice(account.price);
                return (
                  <Link
                    key={account.id}
                    href={`/marketplace/${account.id}`}
                    className="card overflow-hidden hover:scale-105 transition group"
                  >
                    <div className="relative h-48 overflow-hidden bg-slate-800">
                      <img
                        src={account.image}
                        alt={account.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-lg mb-2">{account.title}</h3>

                      <div className="flex items-center gap-2 mb-3">
                        <Star size={16} className="text-gold fill-gold" />
                        <span className="font-semibold">{account.rating}</span>
                        <span className="text-slate-500 text-sm">({account.reviews})</span>
                      </div>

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

                      <p className="text-xs text-slate-500 mb-3">by {account.seller.username}</p>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-slate-500">Base: {account.price}</p>
                          <p className="text-xl font-bold text-gold">
                            {totalPrice.toLocaleString()} TSH
                          </p>
                          <p className="text-xs text-slate-500">+6000 TSH admin tax</p>
                        </div>
                        <button className="btn-gradient px-3 py-2 rounded text-sm font-semibold">
                          <ShoppingCart size={16} />
                        </button>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
