'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ease-in-out ${
        isScrolled 
          ? 'py-4 bg-white/70 backdrop-blur-xl border-b border-orange-100/50 shadow-[0_4px_30px_rgba(0,0,0,0.03)]' 
          : 'py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        
        {/* === BRAND LOGO === */}
        <Link href="/" className="relative group flex items-center gap-3">
          <div className="flex flex-col">
            <span className={`text-xl md:text-2xl font-bold tracking-tighter leading-none transition-colors duration-300 ${isScrolled ? 'text-foreground' : 'text-foreground'}`}>
              Dapur Rasa <span className="text-primary italic font-serif">Nusantara</span>
            </span>
            <span className={`text-[9px] uppercase tracking-[0.3em] font-black mt-1 transition-all duration-500 ${isScrolled ? 'opacity-0 h-0 overflow-hidden' : 'opacity-40'}`}>
              Autentik & Tradisional
            </span>
          </div>
        </Link>

        {/* === DESKTOP NAVIGATION === */}
        <div className="hidden lg:flex items-center gap-10">
          <div className="flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-foreground/60">
            {['Menu', 'Best Seller', 'About', 'Location'].map((item) => (
              <Link 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                className="hover:text-primary transition-all relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* CTA Tunggal & Eksklusif */}
          <Link 
            href="https://wa.me/08983908836" 
            className="bg-foreground text-white px-8 py-3.5 rounded-full text-xs font-black uppercase tracking-[0.2em] hover:bg-primary transition-all duration-500 hover:shadow-[0_10px_20px_-5px_rgba(249,115,22,0.4)] hover:-translate-y-1 active:scale-95"
          >
            Reservasi Meja
          </Link>
        </div>

        {/* === MOBILE TOGGLE === */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden w-12 h-12 flex flex-col items-center justify-center gap-1.5 bg-orange-50 rounded-2xl"
        >
          <span className={`h-0.5 bg-primary transition-all duration-300 ${mobileMenuOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`} />
          <span className={`h-0.5 bg-primary transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : 'w-4'}`} />
          <span className={`h-0.5 bg-primary transition-all duration-300 ${mobileMenuOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-5'}`} />
        </button>
      </div>

      {/* === MOBILE MENU OVERLAY === */}
      <div className={`absolute top-full left-0 right-0 bg-white border-t border-orange-100 shadow-2xl transition-all duration-500 lg:hidden overflow-hidden ${mobileMenuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-8 flex flex-col gap-6 text-center">
          {['Menu', 'Best Seller', 'About', 'Location'].map((item) => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`} 
              onClick={() => setMobileMenuOpen(false)}
              className="text-xl font-serif italic font-medium text-foreground hover:text-primary"
            >
              {item}
            </Link>
          ))}
          <Link 
            href="https://wa.me/08983908836"
            className="bg-primary text-white py-4 rounded-2xl font-bold uppercase tracking-widest text-sm"
          >
            Pesan Sekarang
          </Link>
        </div>
      </div>
    </nav>
  );
}