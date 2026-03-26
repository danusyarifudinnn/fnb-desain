import Hero from "@/components/Hero";
import MenuList from "@/components/MenuList";
import BestSeller from "@/components/BestSeller";
import Testimonials from "@/components/Testimonials";
import { About, Location } from "@/components/Info";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <BestSeller />
      <MenuList />
      <About />
      <Testimonials />
      <Location />
    </main>
  );
}
