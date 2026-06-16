'use client';

import Link from 'next/link';
import { Zap, Shield, TrendingUp } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-12 text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to Trade?</h2>
        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
          Join thousands of players trading safely on eFootball Market Hub. Verified accounts, secure transactions, and instant delivery.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="flex flex-col items-center gap-3">
            <Shield className="text-gold" size={32} />
            <h3 className="font-bold">100% Safe</h3>
            <p className="text-sm text-primary-100">Escrow protected transactions</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Zap className="text-gold" size={32} />
            <h3 className="font-bold">Instant Delivery</h3>
            <p className="text-sm text-primary-100">Accounts ready immediately</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <TrendingUp className="text-gold" size={32} />
            <h3 className="font-bold">Best Prices</h3>
            <p className="text-sm text-primary-100">Competitive market rates</p>
          </div>
        </div>

        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/marketplace"
            className="bg-white text-primary-600 px-8 py-3 rounded-lg font-bold hover:scale-105 transition"
          >
            Browse Accounts
          </Link>
          <Link
            href="/sell"
            className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition"
          >
            Sell Your Account
          </Link>
        </div>
      </div>
    </section>
  );
}
