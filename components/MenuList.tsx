'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import MenuCard from './MenuCard';
import menuData from '@/data/menu.json';

export default function MenuList() {
  const [filter, setFilter] = useState('All');
  
  const categories = useMemo(() => {
    const cats = ['All', ...Array.from(new Set(menuData.map(item => item.category)))];
    return cats;
  }, []);

  const filteredItems = useMemo(() => {
    return filter === 'All' 
      ? menuData 
      : menuData.filter(item => item.category === filter);
  }, [filter]);

  return (
    <section id="menu" className="section-padding flex flex-col items-center bg-background/50">
      {/* Header Section - Editorial Style */}
      <div className="text-center mb-16 max-w-3xl">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="h-[1px] w-8 bg-primary/40"></span>
          <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs">Pilihan Terbaik</span>
          <span className="h-[1px] w-8 bg-primary/40"></span>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground tracking-tight">
          Jelajahi <span className="italic font-medium text-primary">Rasa</span> Kami
        </h2>
        <p className="text-foreground/60 text-lg leading-relaxed">
          Setiap piring adalah perpaduan sempurna antara bahan organik segar dan bumbu warisan yang dimasak dengan penuh cinta.
        </p>
      </div>

      {/* Filter Tabs - Modern & Minimalist */}
      <div className="flex flex-wrap gap-3 md:gap-6 items-center justify-center mb-16 p-2 bg-white/40 backdrop-blur-sm rounded-[2rem] border border-orange-100/50">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-500 tracking-wide ${
              filter === cat 
                ? 'bg-primary text-white shadow-[0_10px_20px_-5px_rgba(249,115,22,0.4)] scale-105' 
                : 'text-foreground/60 hover:text-primary hover:bg-white rounded-full'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full mb-24">
        {filteredItems.map(item => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
      
      {/* Catering CTA - Minimalist Banner Style */}
      <div className="w-full max-w-6xl relative group">
        <div className="absolute inset-0 bg-primary/5 rounded-[3.5rem] -rotate-1 group-hover:rotate-0 transition-transform duration-700" />
        <div className="bg-white p-10 md:p-16 rounded-[3.5rem] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.05)] border border-orange-100 flex flex-col lg:flex-row items-center gap-10 relative z-10 overflow-hidden">
          
          {/* Decorative Circle */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-background rounded-full -mr-32 -mt-32 z-0" />
          
          <div className="flex-1 text-center lg:text-left relative z-10">
            <div className="inline-flex items-center gap-2 mb-4 text-primary bg-orange-50 px-4 py-1.5 rounded-full">
               <span className="text-lg">🍱</span>
               <span className="text-xs font-bold uppercase tracking-widest">Layanan Katering</span>
            </div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-foreground mb-6">
              Meriahkan Acara Anda dengan <br className="hidden md:block" />
              <span className="text-primary italic font-medium">Kelezatan Nusantara</span>
            </h3>
            <p className="text-foreground/60 text-lg max-w-xl">
              Tersedia paket spesial untuk acara kantor, reuni keluarga, hingga syukuran. Kami urus makanannya, Anda nikmati momennya.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
            <Link 
              href="https://wa.me/08983908836?text=Halo%20Dapur%20Rasa%20Nusantara,%20saya%20ingin%20tanya%20mengenai%20katering." 
              className="btn-primary !px-12 !py-5 text-lg shadow-xl shadow-orange-100 text-center"
            >
              Hubungi Kami
            </Link>
            <Link 
              href="#contact" 
              className="px-12 py-5 border-2 border-orange-100 text-foreground font-bold rounded-2xl hover:bg-orange-50 transition-all text-center"
            >
              Lihat Pricelist
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}