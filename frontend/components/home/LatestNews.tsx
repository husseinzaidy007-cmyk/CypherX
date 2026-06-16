'use client';

import Link from 'next/link';
import { Calendar, TrendingUp, Zap } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    title: 'New Season 24 Update Released',
    description: 'Major balance changes and new player additions in the latest patch.',
    date: '2024-06-15',
    category: 'Patch Notes',
    image: 'https://via.placeholder.com/400x250/0ea5e9/ffffff?text=Season+24',
  },
  {
    id: 2,
    title: 'Top 10 Best Formations for 2024',
    description: 'Meta tactics analysis and team building strategies.',
    date: '2024-06-14',
    category: 'Strategy',
    image: 'https://via.placeholder.com/400x250/06b6d4/ffffff?text=Top+Formations',
  },
  {
    id: 3,
    title: 'TOTS Cards Now Available',
    description: 'Team of the Season special cards drop this week.',
    date: '2024-06-13',
    category: 'Event',
    image: 'https://via.placeholder.com/400x250/10b981/ffffff?text=TOTS+Cards',
  },
];

export default function LatestNews() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto bg-slate-900/30 rounded-2xl">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Latest News & Updates</h2>
        <p className="text-slate-400 text-lg">Stay informed with the latest eFootball news and patches</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {newsItems.map((news) => (
          <Link
            key={news.id}
            href={`/news/${news.id}`}
            className="card overflow-hidden hover:border-primary-500 transition group"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden bg-slate-800">
              <img
                src={news.image}
                alt={news.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
              />
              <div className="absolute top-3 left-3 bg-primary-600 text-white px-3 py-1 rounded text-xs font-semibold">
                {news.category}
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-center gap-2 text-slate-400 text-sm mb-3">
                <Calendar size={16} />
                <span>{new Date(news.date).toLocaleDateString()}</span>
              </div>
              <h3 className="font-bold text-lg mb-2 group-hover:text-primary-400 transition line-clamp-2">
                {news.title}
              </h3>
              <p className="text-slate-400 text-sm line-clamp-2">{news.description}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          href="/news"
          className="inline-block border border-primary-500 text-primary-400 px-8 py-3 rounded-lg font-semibold hover:bg-primary-500/10 transition"
        >
          View All News →
        </Link>
      </div>
    </section>
  );
}
