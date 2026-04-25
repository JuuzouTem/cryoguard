import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { Technology } from "@/components/sections/Technology";
import { MarketVision } from "@/components/sections/MarketVision";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col w-full bg-background relative selection:bg-neon/30 selection:text-white">
      <Navbar />
      
      <div id="hero" aria-label="Giriş Bölümü">
        <Hero />
      </div>
      
      <div id="cozum" aria-label="Problem ve Çözüm Bölümü">
        <ProblemSolution />
      </div>
      
      <div id="teknoloji" aria-label="Teknoloji Bölümü">
        <Technology />
      </div>
      
      <div id="vizyon" aria-label="Pazar ve Vizyon Bölümü">
        <MarketVision />
      </div>
      
      {/* İletişim ID'si eklendi */}
      <div id="iletisim" aria-label="İletişim Bölümü">
        <Footer />
      </div>
    </main>
  );
}