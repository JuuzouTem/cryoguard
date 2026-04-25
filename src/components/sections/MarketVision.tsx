"use client";

import { motion } from "framer-motion";
import { Globe, TrendingUp, Target } from "lucide-react";

export const MarketVision = () => {
  return (
    <section className="relative w-full py-32 px-4 overflow-hidden">
      {/* Mavi Okyanus Vurgusu İçin Arka Plan Parıltıları */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-800px h-400px bg-blue-600/10 rounded-[100%] blur-[120px] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-sm font-medium text-blue-400 border-blue-500/20 mb-8">
            <Globe className="w-4 h-4" />
            Mavi Okyanus Stratejisi
          </span>
          <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-8 leading-tight">
            Kriyoprezervasyonda <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-neon to-emerald-400">
              Yeni Bir Standart.
            </span>
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-xl leading-relaxed">
            Hücre tedavisinden organ nakline kadar milyarlarca dolarlık biyoteknoloji pazarında, toksisiteyi ortadan kaldırarak yalnızca mevcut pazar payını almıyoruz; <strong className="text-white font-medium">oyunun kurallarını yeniden yazıyoruz.</strong>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-16"
        >
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
              <TrendingUp className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <div className="font-heading font-bold text-2xl text-white">Limitsiz</div>
              <div className="text-slate-500 text-sm">Ölçeklenebilirlik</div>
            </div>
          </div>
          <div className="hidden sm:block w-px h-12 bg-white/10" />
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-full bg-neon/10 flex items-center justify-center border border-neon/20">
              <Target className="w-6 h-6 text-neon" />
            </div>
            <div>
              <div className="font-heading font-bold text-2xl text-white">Patentli</div>
              <div className="text-slate-500 text-sm">Derin Teknoloji</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};