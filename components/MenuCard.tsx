'use client';

import Image from 'next/image';
import Link from 'next/link';

interface MenuItem {
  id: number;
  name: string;
  price: number;
  image: string;
  isBestSeller: boolean;
  category: string;
}

export default function MenuCard({ item }: { item: MenuItem }) {
  const whatsappUrl = `https://wa.me/08983908836?text=Halo%20Dapur%20Rasa%20Nusantara,%20saya%20mau%20pesan%20${encodeURIComponent(item.name)}`;

  return (
    <div className="card group flex flex-col h-full border-none shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)] bg-white transition-all duration-500">
      
      {/* Container Foto dengan Overlay Halus */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image 
          src={item.image} 
          alt={item.name} 
          fill 
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        
        {/* Label Category - Minimalis di Pojok */}
        <div className="absolute bottom-3 left-3">
          <span className="bg-white/80 backdrop-blur-md text-foreground px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-sm">
            {item.category}
          </span>
        </div>

        {/* Best Seller Badge - Lebih "Warm" & Menarik */}
        {item.isBestSeller && (
          <div className="absolute top-4 right-4 bg-accent text-foreground px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-md flex items-center gap-1.5 animate-in fade-in zoom-in duration-500">
            <span className="text-xs">⭐</span> Best Seller
          </div>
        )}
      </div>

      {/* Konten Menu */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-foreground mb-1 leading-tight group-hover:text-primary transition-colors duration-300">
            {item.name}
          </h3>
          {/* Deskripsi (Opsional jika ada di JSON) - Membuat card lebih informatif */}
          <p className="text-foreground/50 text-xs leading-relaxed line-clamp-2">
            Diracik dengan bumbu rahasia dapur kami untuk cita rasa nusantara yang autentik.
          </p>
        </div>

        {/* Harga & Button - Dibuat Jelas & Clean */}
        <div className="mt-auto pt-4 border-t border-orange-50 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase font-bold text-foreground/40 tracking-wider">Harga</p>
            <p className="text-lg font-bold text-primary">
              Rp {item.price.toLocaleString('id-ID')}
            </p>
          </div>

          <Link 
            href={whatsappUrl} 
            className="w-12 h-12 bg-background hover:bg-primary text-primary hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm active:scale-90 group/btn"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6 transition-transform group-hover/btn:scale-110" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </Link>
        </div>
        
        {/* Tombol Pesan Full (Akan muncul/efek lebih kuat di hover) */}
        <Link 
          href={whatsappUrl}
          className="btn-primary mt-5 opacity-0 h-0 overflow-hidden group-hover:h-auto group-hover:opacity-100 group-hover:py-3 transition-all duration-500 ease-in-out text-sm"
        >
          Pesan Sekarang
        </Link>
      </div>
    </div>
  );
}