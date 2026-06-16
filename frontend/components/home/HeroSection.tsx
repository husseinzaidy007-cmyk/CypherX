'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Star, Zap } from 'lucide-react';

const heroSlides = [
  {
    title: 'Premium eFootball Accounts',
    description: 'Buy verified accounts with rare players and high ratings',
    image: 'https://via.placeholder.com/1200x500/0ea5e9/ffffff?text=Premium+Accounts',
    badge: '🔥 Best Sellers',
  },
  {
    title: 'Safe & Secure Trading',
    description: 'All transactions protected with escrow and verification',
    image: 'https://via.placeholder.com/1200x500/06b6d4/ffffff?text=Safe+Trading',
    badge: '✅ Verified',
  },
  {
    title: 'Competitive Prices',
    description: 'Find the best deals on the market today',
    image: 'https://via.placeholder.com/1200x500/10b981/ffffff?text=Best+Prices',
    badge: '💰 Deals',
  },
];

export default function HeroSection() {
  return (
    <section className="relative h-[500px] md:h-[600px] overflow-hidden">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{ delay: 5000 }}
        navigation
        pagination={{ clickable: true }}
        className="h-full"
      >
        {heroSlides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div
              className="w-full h-full bg-cover bg-center relative"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60"></div>

              {/* Content */}
              <div className="absolute inset-0 flex items-center justify-center text-center px-4">
                <div className="max-w-2xl animate-slide-up">
                  <div className="inline-block mb-4 px-4 py-2 bg-gold/20 text-gold rounded-full text-sm font-semibold">
                    {slide.badge}
                  </div>
                  <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl text-slate-200 mb-8">
                    {slide.description}
                  </p>
                  <div className="flex gap-4 justify-center flex-wrap">
                    <button className="btn-gradient px-8 py-3 rounded-lg font-semibold hover:scale-105 transition">
                      Browse Now
                    </button>
                    <button className="px-8 py-3 rounded-lg font-semibold border border-primary-500 text-primary-400 hover:bg-primary-500/10 transition">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
