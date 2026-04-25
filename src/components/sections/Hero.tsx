"use client";

import { motion, Variants } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowDown, Dna } from "lucide-react";

export const Hero = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const scrollToTechnology = () => {
    document.getElementById("cozum")?.scrollIntoView({ behavior: "smooth" });
  };

  // Yeni Scroll Fonksiyonu
  const scrollToContact = () => {
    document.getElementById("iletisim")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 pt-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-600px h-600px bg-neon/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-400px h-400px bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-sm font-medium text-neon border-neon/20">
            <Dna className="w-4 h-4" />
            Akıllı Protein İnovasyonu
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-heading text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight"
        >
          Sıfır Toksisite, <br className="hidden md:block" />
          <span className="text-gradient">%100 Canlılık.</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl"
        >
          CryoGuard, geleneksel kriyoprezervasyondaki DMSO toksisitesi sorununa
          karşı geliştirdiği devrim niteliğindeki protein teknolojisi ile
          hücreleri geleceğe güvenle taşıyor.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Button variant="primary" size="lg" onClick={scrollToTechnology}>
            Teknolojiyi Keşfet
          </Button>
          <Button variant="outline" size="lg" onClick={scrollToContact}>
            Bizimle İletişime Geç
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500"
      >
        <span className="text-xs tracking-widest uppercase">Aşağı Kaydır</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown className="w-5 h-5 text-neon/70" />
        </motion.div>
      </motion.div>
    </section>
  );
};