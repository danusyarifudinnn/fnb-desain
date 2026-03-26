'use client';

import Image from 'next/image';
import Link from 'next/link';

export function About() {
  return (
    <section id="about" className="section-padding flex flex-col lg:flex-row items-center gap-16 lg:gap-20 my-28">
      {/* === VISUAL SIDE === */}
      <div className="flex-1 relative order-2 lg:order-1 w-full">
        {/* Dekorasi Aksen Soft (Mengambil warna Accent dari CSS Var) */}
        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-accent/10 rounded-full blur-3xl z-0" />
        
        <div className="relative z-10 w-full max-w-md mx-auto lg:ml-0">
          {/* Main Photo Frame: Warm Minimal Style */}
          <div className="relative aspect-[4/5] w-full rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.12)] border-[12px] border-white transition-transform duration-700 hover:rotate-1 group">
            <Image 
              src="/images/hero.png" 
              alt="Dedikasi Dapur Rasa Nusantara" 
              fill 
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              priority
            />
            {/* Overlay Halus agar foto terlihat lebih warm */}
            <div className="absolute inset-0 bg-orange-900/5 mix-blend-multiply" />
          </div>

          {/* Floating Years Badge: Menggunakan warna Primary */}
          <div className="absolute -bottom-8 -right-4 md:-right-10 bg-primary text-white p-8 rounded-[2.5rem] shadow-2xl flex flex-col items-center justify-center border-4 border-background transform -rotate-6 hover:rotate-0 transition-all duration-500 group-hover:scale-105">
            <span className="text-5xl font-serif italic font-bold leading-none">10+</span>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] mt-3 opacity-90 text-center leading-tight">
              Tahun <br/> Menjaga Rasa
            </span>
          </div>
        </div>
      </div>
      
      {/* === TEXT SIDE === */}
      <div className="flex-1 text-left order-1 lg:order-2">
        <div className="flex items-center gap-4 mb-6">
          <span className="h-[2px] w-12 bg-primary/40 rounded-full"></span>
          <span className="text-primary font-bold uppercase tracking-[0.25em] text-xs">Sejarah & Filosofi</span>
        </div>
        
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-[1.15] text-foreground tracking-tight">
          Menghidupkan Kembali <br/>
          <span className="text-primary italic font-serif leading-snug">Warisan Rasa Nusantara.</span>
        </h2>
        
        <div className="space-y-6 text-foreground/70 leading-relaxed text-lg font-light">
          <p>
            Berawal dari dapur mungil keluarga di sudut Jakarta, kami hadir untuk menjawab kerinduan akan <span className="text-foreground font-semibold italic underline decoration-accent/40 underline-offset-4">"Masakan Ibu"</span> di tengah hiruk pikuk kota.
          </p>
          <p>
            Kami percaya masakan terbaik lahir dari kesabaran. Setiap bumbu kami ulek secara tradisional untuk mempertahankan kekuatan aroma rempah asli Indonesia, tanpa tambahan MSG atau pengawet buatan.
          </p>
          
          {/* Quote Block */}
          <div className="relative mt-10 p-8 rounded-[2rem] bg-white border border-orange-100 shadow-sm overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="text-primary"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C15.4647 8 15.017 8.44772 15.017 9V12C15.017 12.5523 14.5693 13 14.017 13H12.017V21H14.017ZM6.017 21L6.017 18C6.017 16.8954 6.91243 16 8.017 16H11.017C11.5693 16 12.017 15.5523 12.017 15V9C12.017 8.44772 11.5693 8 11.017 8H8.017C7.46472 8 7.017 8.44772 7.017 9V12C7.017 12.5523 6.56929 13 6.017 13H4.017V21H6.017Z" /></svg>
            </div>
            <p className="italic text-foreground relative z-10 leading-relaxed">
              "Bagi kami, memasak bukan sekadar profesi, melainkan cara kami berbagi kehangatan rumah kepada Anda."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Location() {
  return (
    <section id="location" className="section-padding my-28">
      {/* Container utama menggunakan class .card dari globals.css */}
      <div className="bg-white rounded-[4rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.06)] overflow-hidden border border-orange-100/50 flex flex-col lg:flex-row min-h-[650px] relative">
        
        {/* === INFO SIDE === */}
        <div className="lg:w-[45%] p-10 md:p-20 flex flex-col justify-center bg-background/20 relative">
          {/* Aksen titik-titik dekoratif */}
          <div className="absolute top-10 left-10 opacity-20 hidden md:block">
            <div className="grid grid-cols-4 gap-2">
              {[...Array(16)].map((_, i) => (
                <div key={i} className="w-1 h-1 bg-primary rounded-full" />
              ))}
            </div>
          </div>

          <div className="inline-flex items-center gap-3 mb-8 px-5 py-2 rounded-full bg-white border border-orange-100 w-fit shadow-sm">
            <span className="text-sm animate-bounce">📍</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Titik Temu</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-12 leading-[1.1] text-foreground tracking-tight">
            Mampir & <br/> <span className="text-primary italic font-serif leading-normal underline decoration-accent/30 decoration-4 underline-offset-8">Rasakan Langsung</span>
          </h2>
          
          <div className="space-y-12">
            {/* Item 1: Alamat */}
            <div className="flex items-start gap-6 group">
              <div className="w-14 h-14 shrink-0 rounded-[1.25rem] bg-white shadow-sm border border-orange-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="pt-1">
                <h4 className="font-bold text-lg mb-2 text-foreground uppercase tracking-wider text-sm opacity-50">Alamat Warung</h4>
                <p className="text-foreground font-medium text-lg leading-snug">Jl. Kemang Raya No. 45, <br/>Jakarta Selatan, 12730</p>
              </div>
            </div>

            {/* Item 2: Jam Buka */}
            <div className="flex items-start gap-6 group">
              <div className="w-14 h-14 shrink-0 rounded-[1.25rem] bg-white shadow-sm border border-orange-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="pt-1">
                <h4 className="font-bold text-lg mb-2 text-foreground uppercase tracking-wider text-sm opacity-50">Jam Sajian</h4>
                <p className="text-foreground/80 font-medium leading-relaxed">
                  Senin - Jumat: <span className="text-foreground font-bold">10:00 - 20:00</span> <br/>
                  Sabtu & Libur: <span className="text-foreground font-bold">10:00 - 18:00</span>
                </p>
              </div>
            </div>
          </div>

          {/* Tombol CTA Lokasi */}
          <div className="mt-16 pt-10 border-t border-orange-100/60">
            <a 
              href="https://maps.google.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-4 w-full justify-center group/btn"
            >
              Buka di Google Maps
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform group-hover/btn:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
        
        {/* === MAP SIDE === */}
        <div className="lg:w-[55%] min-h-[500px] relative group overflow-hidden">
          {/* Iframe Maps - Sesuai vibe warm dengan filter soft */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126906.70291986561!2d106.74601174335939!3d-6.285496699999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1f01695427d%3A0x6d9f52f55694a11!2sKemang%2C%20Jakarta%20Selatan!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            className="transition-all duration-1000 contrast-[0.9] saturate-[0.7] hover:contrast-100 hover:saturate-100 group-hover:scale-105"
          ></iframe>
          
          {/* Float Badge di Peta */}
          <div className="absolute bottom-10 right-10 z-20 bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl border border-white/50 hidden md:block">
            <p className="text-xs font-bold text-primary mb-1 tracking-widest uppercase">Parkir Luas</p>
            <p className="text-foreground text-sm font-medium">Tersedia Area Outdoor & VIP</p>
          </div>
        </div>
      </div>
    </section>
  );
}