import { Dna, Mail } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full border-t border-white/10 bg-background/50 backdrop-blur-lg pt-16 pb-8 px-4 mt-auto z-20">
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center text-center">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-neon/10 flex items-center justify-center border border-neon/20 shadow-neon">
            <Dna className="w-6 h-6 text-neon" />
          </div>
          <span className="font-heading font-bold text-2xl tracking-wide text-white">
            CryoGuard
          </span>
        </div>
        
        <p className="text-slate-400 max-w-md mb-8">
          Geleceğin hücresel koruma teknolojisi. Sıfır toksisite, maksimum canlılık.
        </p>

        <a 
          href="mailto:contact@cryoguard.com" 
          className="inline-flex items-center gap-2 text-slate-300 hover:text-neon transition-colors duration-300 mb-12"
        >
          <Mail className="w-5 h-5" />
          contact@cryoguard.com
        </a>

        <div className="w-full h-px bg-linear-to-r from-transparent via-white/10 to-transparent mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between w-full text-sm text-slate-500">
          <p>© {currentYear} CryoGuard Biyoteknoloji. Tüm hakları saklıdır.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Gizlilik Politikası</a>
            <a href="#" className="hover:text-white transition-colors">Kullanım Koşulları</a>
          </div>
        </div>
      </div>
    </footer>
  );
};