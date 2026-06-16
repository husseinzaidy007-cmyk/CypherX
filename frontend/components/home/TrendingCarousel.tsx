'use client';

import { Star, TrendingUp } from 'lucide-react';

const trendingAccounts = [
  { id: 1, name: 'Mbappé 99', price: '$599', trend: '+15%', views: '2.3K' },
  { id: 2, name: 'Ronaldo 98', price: '$549', trend: '+12%', views: '1.9K' },
  { id: 3, name: 'Haaland 97', price: '$499', trend: '+8%', views: '1.5K' },
  { id: 4, name: 'Neymar 96', price: '$449', trend: '+5%', views: '1.2K' },
];

export default function TrendingCarousel() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Trending This Week</h2>
        <p className="text-slate-400 text-lg">Most viewed and highest demand accounts</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {trendingAccounts.map((account) => (
          <div
            key={account.id}
            className="card p-6 text-center hover:scale-105 transition cursor-pointer group"
          >
            <div className="text-5xl mb-4 group-hover:scale-110 transition">⚽</div>
            <h3 className="font-bold text-xl mb-2 group-hover:text-primary-400 transition">
              {account.name}
            </h3>
            <p className="text-slate-400 text-sm mb-4">Views: {account.views}</p>
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold text-gold">{account.price}</span>
              <span className="text-green-400 font-semibold flex items-center gap-1">
                <TrendingUp size={16} />
                {account.trend}
              </span>
            </div>
            <button className="btn-gradient w-full py-2 rounded font-semibold hover:opacity-90 transition">
              View Details
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
