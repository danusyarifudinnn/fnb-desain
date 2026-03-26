'use client';

const testimonials = [
  {
    name: "Siska Amelia",
    role: "Karyawan Swasta",
    text: "Rasanya enak banget, kaya masakan rumah! Nasi goreng spesialnya bener-bener gak pelit bumbunya. Porsinya juga banyak banget.",
    rating: 5
  },
  {
    name: "Budi Santoso",
    role: "Mahasiswa",
    text: "Cepat dan murah, recommended! Pas banget buat kantong mahasiswa tapi rasanya bintang lima. Mie goreng jawanya juara!",
    rating: 5
  },
  {
    name: "Rini Wulandari",
    role: "Ibu Rumah Tangga",
    text: "Langganan tiap minggu buat keluarga. Anak-anak suka banget sama ayam bakar madunya. Praktis dan rasanya autentik.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Dekorasi Background dihilangkan untuk kesan yang lebih Clean */}
      
      <div className="relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-[1px] w-8 bg-primary/30"></span>
            <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs">Suara Pelanggan</span>
            <span className="h-[1px] w-8 bg-primary/30"></span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground tracking-tight leading-[1.1]">
            Kisah Rasa dari <br />
            <span className="text-primary italic font-serif font-medium">Pelanggan Setia</span>
          </h2>
          <p className="text-foreground/60 text-lg leading-relaxed font-light italic">
            "Lebih dari sekadar hidangan, ini tentang kehangatan yang kami sajikan di setiap meja."
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {testimonials.map((t, idx) => (
            <div 
              key={idx} 
              className="group bg-white p-10 lg:p-12 rounded-[3rem] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.03)] border border-orange-100/50 flex flex-col transition-all duration-700 hover:shadow-[0_40px_80px_-20px_rgba(249,115,22,0.1)] hover:-translate-y-2 relative"
            >
              {/* Quote Icon Dekoratif */}
              <div className="absolute top-8 right-10 text-primary/5 group-hover:text-primary/10 transition-colors duration-500">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C15.4647 8 15.017 8.44772 15.017 9V12C15.017 12.5523 14.5693 13 14.017 13H12.017V21H14.017ZM6.017 21L6.017 18C6.017 16.8954 6.91243 16 8.017 16H11.017C11.5693 16 12.017 15.5523 12.017 15V9C12.017 8.44772 11.5693 8 11.017 8H8.017C7.46472 8 7.017 8.44772 7.017 9V12C7.017 12.5523 6.56929 13 6.017 13H4.017V21H6.017Z" />
                </svg>
              </div>

              {/* Bintang - Lebih Minimalis */}
              <div className="flex gap-1 mb-8">
                {[...Array(t.rating)].map((_, i) => (
                  <svg 
                    key={i} 
                    className="w-5 h-5 text-accent fill-current group-hover:scale-110 transition-transform duration-300" 
                    viewBox="0 0 20 20"
                    style={{ transitionDelay: `${i * 50}ms` }}
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Teks Testimoni - Font Light/Medium agar Clean */}
              <blockquote className="text-foreground/80 text-xl leading-[1.6] font-light mb-12 flex-grow">
                "{t.text}"
              </blockquote>

              {/* Author Section */}
              <div className="flex items-center gap-5 pt-8 border-t border-orange-50/60">
                <div className="relative">
                  {/* Inisial Nama dengan Styling Artisan */}
                  <div className="w-14 h-14 rounded-2xl bg-background border border-orange-100 flex items-center justify-center text-xl font-serif italic font-bold text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                    {t.name.charAt(0)}
                  </div>
                  {/* Checkmark Verifikasi Kecil */}
                  <div className="absolute -bottom-1 -right-1 bg-green-500 text-white p-1 rounded-full border-2 border-white">
                    <svg className="w-2 h-2 fill-current" viewBox="0 0 20 20"><path d="M0 11l2-2 5 5L18 3l2 2L7 18z"/></svg>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors duration-300">
                    {t.name}
                  </h4>
                  <p className="text-foreground/40 text-[10px] font-bold uppercase tracking-[0.2em]">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Halus */}
        <div className="mt-20 text-center">
          <p className="text-foreground/50 text-sm font-medium mb-4">Punya pengalaman serupa?</p>
          <a 
            href="https://wa.me/628..." 
            className="text-primary font-bold hover:underline underline-offset-8 transition-all decoration-2 decoration-primary/30"
          >
            Tulis Ulasan di Google Maps →
          </a>
        </div>
      </div>
    </section>
  );
}