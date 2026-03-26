import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Footer, WhatsAppFAB } from "@/components/Extra";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://dapurrasanusantara.com"),
  title: "Dapur Rasa Nusantara - Makanan Enak di Jakarta",
  description: "Pesan makanan rumahan lezat langsung via WhatsApp. Cepat, hangat, dan harga terjangkau. Warung makan autentik di Jakarta Pusat.",
  keywords: "makanan enak jakarta, warung makan, pesan makanan, kuliner jakarta, nasi goreng spesal, ayam bakar madu",
  authors: [{ name: "Dapur Rasa Nusantara" }],
  openGraph: {
    title: "Dapur Rasa Nusantara - Makanan Enak di Jakarta",
    description: "Pesan makanan rumahan lezat langsung via WhatsApp. Cepat, hangat, dan harga terjangkau.",
    images: ["/images/hero.png"],
    type: "website",
    url: "https://dapurrasanusantara.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dapur Rasa Nusantara - Makanan Enak di Jakarta",
    description: "Pesan makanan rumahan lezat langsung via WhatsApp.",
    images: ["/images/hero.png"],
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Dapur Rasa Nusantara",
    "image": "https://dapurrasanusantara.com/images/hero.png",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Kemang Raya No. 45",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "Jakarta",
      "postalCode": "12730",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -6.229728,
      "longitude": 106.845599
    },
    "url": "https://dapurrasanusantara.com",
    "telephone": "08983908836",
    "servesCuisine": "Indonesian",
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "10:00",
        "closes": "20:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "10:00",
        "closes": "18:00"
      }
    ]
  };

  return (
    <html lang="id">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} antialiased selection:bg-primary/20 selection:text-primary`}>
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFAB />
      </body>
    </html>
  );
}
