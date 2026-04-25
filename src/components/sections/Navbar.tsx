"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dna, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const Navbar = () => {
  const[isScrolled, setIsScrolled] = useState(false);
  const[isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  },[]);

  const navLinks =[
    { name: "Problem & Çözüm", href: "#cozum" },
    { name: "Teknoloji", href: "#teknoloji" },
    { name: "Vizyon", href: "#vizyon" },
  ];

  // Yeni Scroll Fonksiyonu
  const scrollToContact = () => {
    document.getElementById("iletisim")?.scrollIntoView({ behavior: "smooth" });
    if (isMobileMenuOpen) setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/80 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          <a href="#" aria-label="Ana Sayfa" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-neon/10 flex items-center justify-center border border-neon/20 shadow-neon group-hover:bg-neon/20 transition-colors">
              <Dna className="w-6 h-6 text-neon" />
            </div>
            <span className="font-heading font-bold text-xl tracking-wide text-white">
              CryoGuard
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Ana Menü">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            <Button variant="primary" size="sm" className="hidden lg:inline-flex" onClick={scrollToContact}>
              İletişime Geç
            </Button>
          </nav>

          <button
            className="md:hidden p-2 text-slate-300 hover:text-white focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-label="Menüyü Aç"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-72px left-0 right-0 z-40 bg-background/95 backdrop-blur-lg border-b border-white/10 md:hidden overflow-hidden"
          >
            <nav className="flex flex-col p-4 gap-4" aria-label="Mobil Menü">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 text-lg font-medium text-slate-300 hover:bg-white/5 hover:text-white rounded-lg transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 px-4 pb-2 border-t border-white/10">
                <Button variant="primary" className="w-full" onClick={scrollToContact}>
                  İletişime Geç
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};