'use client';

import Link from 'next/link';

export function WhatsAppFAB() {
  return (
    /* Container fixed untuk handle posisi */
    <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[100]">
      <Link 
        href="https://wa.me/08983908836" 
        target="_blank" 
        rel="noopener noreferrer"
        className="
          flex items-center justify-center
          bg-[#25D366] text-white 
          h-14 md:h-16
          min-w-[3.5rem] md:min-w-[4rem]
          rounded-full md:rounded-[2rem] 
          shadow-[0_20px_40px_-10px_rgba(37,211,102,0.4)] 
          hover:shadow-[0_25px_50px_-10px_rgba(37,211,102,0.5)]
          transition-all duration-500 ease-in-out
          border-2 border-white/20 
          hover:scale-105 active:scale-95
          group px-4 md:px-5
        "
      >
        {/* Konten di dalam Flex Center */}
        <div className="flex items-center justify-center gap-0 group-hover:gap-3 transition-all duration-500">
          
          {/* Ikon WA - Center point tetap terjaga */}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="28" height="28" 
            viewBox="0 0 24 24" 
            fill="currentColor" 
            className="shrink-0 transition-transform group-hover:rotate-[360deg] duration-700"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.502-5.69-1.451l-6.307 1.66zm6.208-4.086l.355.211c1.551.921 3.328 1.408 5.143 1.409 5.597 0 10.147-4.55 10.15-10.148.002-2.712-1.056-5.263-2.981-7.189-1.924-1.926-4.474-2.983-7.181-2.984-5.602 0-10.151 4.549-10.154 10.148 0 2.013.585 3.974 1.691 5.657l.232.353-1.006 3.674 3.76-.987zm11.332-6.54c-.217-.109-1.282-.633-1.481-.705-.198-.073-.343-.109-.488.109-.145.218-.561.705-.688.852-.126.147-.253.164-.47.054-.218-.109-.92-.339-1.751-1.082-.647-.577-1.083-1.289-1.21-1.507-.127-.217-.014-.335.095-.443.098-.098.217-.253.326-.38s.145-.218.217-.363c.073-.145.037-.272-.018-.381-.054-.109-.488-1.178-.669-1.611-.176-.425-.371-.365-.508-.372-.132-.007-.282-.008-.433-.008-.151 0-.397.057-.604.284-.207.227-.791.773-.791 1.884s.808 2.185.92 2.338c.113.153 1.59 2.428 3.851 3.404.538.232.958.371 1.286.475.54.171 1.031.147 1.419.089.432-.065 1.282-.524 1.463-1.031.18-.506.18-.941.127-1.031-.053-.09-.2-.146-.418-.255z" />
          </svg>

          {/* Teks - Hanya muncul saat Hover */}
          <span className="max-w-0 overflow-hidden group-hover:max-w-[180px] transition-all duration-500 ease-in-out font-bold uppercase whitespace-nowrap tracking-widest text-[10px] md:text-xs">
            Pesan Sekarang
          </span>
        </div>
      </Link>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-white rounded-t-[3rem] md:rounded-t-[6rem] pt-20 md:pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Line Top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90%] h-px bg-gradient-to-r from-transparent via-orange-100 to-transparent" />
      
      <div className="section-padding grid grid-cols-1 lg:grid-cols-4 gap-16 lg:gap-12 relative z-10">
        
        {/* Brand Column */}
        <div className="lg:col-span-2 flex flex-col items-center lg:items-start text-center lg:text-left">
          <Link href="/" className="inline-block mb-8 group">
            <span className="text-3xl md:text-4xl font-bold text-foreground tracking-tighter">
              Dapur Rasa <span className="text-primary italic font-serif">Nusantara</span>
            </span>
          </Link>
          <p className="text-foreground/50 text-lg font-light leading-relaxed max-w-md mb-10">
            Membawa kehangatan resep warisan keluarga langsung ke meja makan Anda. Bahan segar, tanpa pengawet, dimasak dengan hati.
          </p>
          
          {/* Social Media - Minimal Editorial Style */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-3">
            {['Instagram', 'Facebook', 'TikTok'].map((social) => (
              <Link 
                key={social} 
                href="#" 
                className="px-6 py-2 rounded-full border border-orange-100 text-[10px] font-bold uppercase tracking-widest text-foreground/60 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300"
              >
                {social}
              </Link>
            ))}
          </div>
        </div>

        {/* Navigation Column */}
        <div className="flex flex-col items-center lg:items-start">
           <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-8 border-b border-orange-100 pb-2 w-fit">Eksplorasi</h4>
           <ul className="space-y-4 text-center lg:text-left">
              {['Menu', 'Best Seller', 'About', 'Location'].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-foreground/70 hover:text-primary font-medium transition-colors text-lg italic font-serif lg:not-italic lg:font-sans lg:text-base">
                    {item}
                  </Link>
                </li>
              ))}
           </ul>
        </div>

        {/* Contact Column */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
           <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-8 border-b border-orange-100 pb-2 w-fit">Hubungi Kami</h4>
           <div className="space-y-8">
              <div>
                <p className="text-[9px] uppercase font-black text-foreground/30 tracking-widest mb-2">WhatsApp Official</p>
                <p className="text-lg font-bold text-foreground tracking-tight hover:text-primary transition-colors">08983908836</p>
              </div>
              <div>
                <p className="text-[9px] uppercase font-black text-foreground/30 tracking-widest mb-2">Korespondensi</p>
                <p className="text-lg font-bold text-foreground tracking-tight hover:text-primary transition-colors underline underline-offset-4 decoration-orange-200">halo@rasanusantara.com</p>
              </div>
           </div>
        </div>
      </div>
      
      {/* Bottom Bar Section */}
      <div className="section-padding border-t border-orange-50 mt-24 pt-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-[10px] font-bold text-foreground/40 tracking-widest uppercase">
              © 2026 DAPUR RASA NUSANTARA.
            </p>
            <p className="text-[9px] font-medium text-foreground/30 tracking-[0.2em]">
              HANDCRAFTED TASTE FROM THE HEART OF INDONESIA.
            </p>
          </div>
          
          <div className="flex gap-10">
            <Link href="#" className="text-[10px] font-black text-foreground/30 hover:text-primary transition-all tracking-[0.15em] uppercase border-b border-transparent hover:border-primary">Privacy</Link>
            <Link href="#" className="text-[10px] font-black text-foreground/30 hover:text-primary transition-all tracking-[0.15em] uppercase border-b border-transparent hover:border-primary">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}