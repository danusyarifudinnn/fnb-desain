'use client';

import Image from 'next/image';
import Link from 'next/link';
import menuData from '@/data/menu.json';

export default function BestSeller() {
  const bestSellers = menuData.filter(item => item.isBestSeller).slice(0, 3);

  return (
    <section id="best-seller" className="section-padding relative overflow-hidden">
      {/* Container Utama dengan Background Warm & Soft */}
      <div className="bg-background border border-orange-100 rounded-[3rem] px-8 py-20 md:px-16 md:py-24 relative overflow-hidden shadow-sm">
        
        {/* Ornamen Minimalis - Menggunakan warna accent yang halus */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/10 rounded-full blur-3xl opacity-50" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-primary/5 rounded-full blur-3xl opacity-50" />

        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8 relative z-10">
          <div className="flex-1 max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[1.5px] bg-primary"></span>
              <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs">Paling Dicari</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-[1.1] text-foreground">
              Menu <span className="text-primary italic font-medium">Terfavorit</span> <br/> Minggu Ini
            </h2>
            <p className="text-foreground/60 text-lg max-w-md leading-relaxed">
              Hidangan yang paling sering dipesan dan dicintai oleh pelanggan kami. Rasakan kelezatan autentik di setiap suapan.
            </p>
          </div>
          <div className="hidden md:block">
            <Link href="#menu" className="btn-secondary px-8 py-4 bg-white/50 backdrop-blur-sm shadow-sm border-orange-100">
              Lihat Semua Menu
            </Link>
          </div>
        </div>

        {/* Grid Card Menu */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 relative z-10">
          {bestSellers.map((item, idx) => (
            <div key={item.id} className="group flex flex-col">
              {/* Image Container dengan Frame Clean */}
              <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-lg bg-white p-2 mb-6 transition-transform duration-500 group-hover:-translate-y-2">
                <div className="relative w-full h-full rounded-[2rem] overflow-hidden">
                  <Image 
                    src={item.image} 
                    alt={item.name} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Label Harga Minimalis di Atas Foto */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-sm">
                    <span className="text-primary font-bold text-sm">Rp {item.price.toLocaleString('id-ID')}</span>
                  </div>
                </div>
              </div>

              {/* Konten Menu */}
              <div className="px-2">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-2xl font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-accent/30 text-3xl font-serif italic italic font-light">0{idx + 1}</span>
                </div>
                
                <p className="text-foreground/50 text-sm mb-6 line-clamp-2 leading-relaxed font-light">
                  Dibuat dengan bahan organik pilihan dan resep turun-temurun untuk cita rasa nusantara.
                </p>

                <Link 
                  href={`https://wa.me/08983908836?text=Halo,%20saya%20mau%20pesan%20${encodeURIComponent(item.name)}`}
                  className="w-full btn-primary !py-4 shadow-orange-100 shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                >
                  Pesan Sekarang
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        {/* Mobile View Button */}
        <div className="mt-16 md:hidden flex justify-center">
          <Link href="#menu" className="btn-secondary w-full text-center">Lihat Semua Menu</Link>
        </div>
      </div>
    </section>
  );
}