"use client";

import { motion, Variants } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Cpu, Network, Database, FlaskConical } from "lucide-react";

const modules =[
  {
    icon: <Cpu className="w-8 h-8 text-neon" />,
    title: "1. Yapay Zeka ile Tasarım",
    description: "Tardigradların doğal koruyucu proteinleri, gelişmiş yapay zeka algoritmaları ve AlphaFold 3 kullanılarak atomik düzeyde modellenir.",
  },
  {
    icon: <Network className="w-8 h-8 text-neon" />,
    title: "2. Moleküler Dinamik",
    description: "OpenMM entegrasyonu ile tasarlanan proteinlerin dondurma ve çözme süreçlerindeki termodinamik stabilitesi simüle edilir.",
  },
  {
    icon: <FlaskConical className="w-8 h-8 text-neon" />,
    title: "3. İn Vitro Validasyon",
    description: "Kusursuzlaştırılmış akıllı protein dizilimleri, laboratuvar ortamında sentezlenerek %100 hücre canlılığı doğrulanır.",
  },
];

export const Technology = () => {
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

  return (
    <section className="relative w-full py-24 px-4 overflow-hidden bg-surface/50 border-y border-white/5">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-neon/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-sm font-medium text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
              <Database className="w-4 h-4" />
              AlphaFold 3 & OpenMM Destekli Deep-Tech
            </div>
          </motion.div>

          <motion.h2 variants={itemVariants} className="font-heading text-3xl md:text-5xl font-bold mb-4">
            Biyolojiyi <span className="text-gradient">Veri ile Yeniden Kodluyoruz</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-slate-400 max-w-2xl mx-auto text-lg">
            Sadece bir kimyasal karışım değil; makine öğrenmesi ve moleküler mühendisliğin kesişiminde yaratılan kusursuz bir biyolojik kalkan.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {modules.map((mod, index) => (
            <motion.div key={index} variants={itemVariants}>
              <GlassCard glowOnHover className="h-full flex flex-col items-start p-8">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 mb-6">
                  {mod.icon}
                </div>
                <h3 className="font-heading text-xl font-semibold text-white mb-3">
                  {mod.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {mod.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};