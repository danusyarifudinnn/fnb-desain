'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 bg-background">
      {/* Background Decorative */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl opacity-40" />
      </div>

      <div className="section-padding flex flex-col lg:flex-row items-center gap-12 lg:gap-20 relative z-10 w-full max-w-7xl">
        
        {/* === BAGIAN TEKS (LEFT) === */}
        <div className="flex-[1.5] text-center lg:text-left animate-in fade-in slide-in-from-left duration-1000">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] text-foreground tracking-tighter">
            Dapur Rasa <span className="text-primary italic decoration-accent/30 underline underline-offset-8">Nusantara</span>
          </h1>
          
          <p className="text-lg md:text-xl text-foreground/80 mb-10 max-w-xl leading-relaxed">
            Menghadirkan kehangatan rumah di setiap hidangan. Masakan lezat, sehat, dan dibuat dengan resep turun-temurun untuk memanjakan lidah Anda.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start">
            <Link href="#menu" className="btn-primary w-full sm:w-auto shadow-orange-200/50 shadow-xl py-4 px-8 flex items-center justify-center gap-2">
              Lihat Menu
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            
            <Link href="https://wa.me/08983908836" className="btn-secondary w-full sm:w-auto bg-white/50 backdrop-blur-sm py-4 px-8 border-2 border-orange-100 font-bold rounded-full">
              Pesan via WhatsApp
            </Link>
          </div>
          
          {/* Social Proof */}
          <div className="mt-12 flex items-center gap-4 justify-center lg:justify-start border-t border-orange-100 pt-8">
            <div className="flex -space-x-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-4 border-background bg-orange-100 overflow-hidden shadow-sm">
                  <div className="w-full h-full bg-orange-200" />
                </div>
              ))}
            </div>
            <div className="text-left">
              <div className="flex text-accent text-sm">⭐⭐⭐⭐⭐</div>
              <p className="text-sm font-medium text-foreground/70">
                <span className="font-bold text-foreground italic text-base">500+</span> Pelanggan Puas
              </p>
            </div>
          </div>
        </div>

        {/* === BAGIAN VISUAL (RIGHT) - DIKECILKAN === */}
        <div className="flex-1 relative animate-in fade-in slide-in-from-right duration-1000 flex justify-center lg:justify-end w-full">
          
          {/* Container ini yang mengontrol ukuran maksimal gambar */}
          <div className="relative w-full max-w-[360px] md:max-w-[420px]">
            
            {/* Frame Foto */}
            <div className="relative w-full aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white rotate-3 hover:rotate-0 transition-all duration-500 group bg-card-bg">
               <Image 
                src="/images/hero.png" 
                alt="Indonesian Food" 
                fill 
                className="object-cover transition-transform group-hover:scale-110 duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-60" />
            </div>
            
            {/* Badge Rating (Disesuaikan posisinya) */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-3xl shadow-xl z-20 border border-orange-50 animate-bounce-slow min-w-[150px]">
              <div className="flex items-center gap-2 mb-1">
                <div className="p-1.5 bg-accent/20 rounded-xl text-base">⭐</div>
                <span className="font-black text-lg text-foreground italic">4.9/5</span>
              </div>
              <p className="text-[9px] font-bold text-foreground/50 uppercase tracking-widest leading-none ml-1">Rating Tertinggi</p>
            </div>

            {/* Badge Promo (Disesuaikan ukurannya) */}
            <div className="absolute -top-6 -right-4 bg-secondary text-white p-5 rounded-[2rem] shadow-2xl z-20 animate-float border-4 border-white">
              <span className="text-2xl font-black block leading-none">Best</span>
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] opacity-90">Quality Food</span>
            </div>

          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(12deg); }
          50% { transform: translateY(-15px) rotate(12deg); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}