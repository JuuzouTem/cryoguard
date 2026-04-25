"use client";

import { motion, Variants } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { AlertOctagon, ShieldCheck, TrendingDown, Activity } from "lucide-react";

export const ProblemSolution = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <section className="relative w-full py-24 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
            Sektörün En Büyük <span className="text-gradient">Darboğazı</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Geleneksel yöntemler hücre hatlarına zarar verirken, biz doğanın kusursuz koruma mekanizmalarını laboratuvara taşıyoruz.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
        >
          {/* Problem Kartı */}
          <motion.div variants={cardVariants}>
            <GlassCard className="h-full border-red-500/20 hover:border-red-500/40 hover:shadow-[0_0_30px_rgba(239,68,68,0.15)] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <AlertOctagon className="w-32 h-32 text-red-500" />
              </div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 mb-6">
                  <AlertOctagon className="w-6 h-6" />
                </div>
                
                <h3 className="font-heading text-2xl font-semibold mb-4 text-white">
                  Geleneksel Yöntem: <span className="text-red-400">DMSO</span>
                </h3>
                
                <p className="text-slate-300 mb-6 leading-relaxed">
                  Şu anki altın standart olan Dimetil Sülfoksit (DMSO), dondurma ve çözme işlemlerinde hücrelerde toksisiteye yol açar. Bu durum, klinik araştırmalarda ve hücresel tedavilerde ciddi sapmalara neden olur.
                </p>

                <div className="bg-red-500/5 border border-red-500/10 rounded-lg p-4 flex items-start gap-4 mt-auto">
                  <TrendingDown className="w-8 h-8 text-red-400 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-red-400 mb-1">Finansal ve Bilimsel Kayıp</h4>
                    <p className="text-sm text-slate-400">Başarısız hücre grupları ve toksisite nedeniyle işlem başına ortalama <strong className="text-red-300">$12.500</strong> zarar verisi raporlanmaktadır.</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Çözüm Kartı (CryoGuard) */}
          <motion.div variants={cardVariants}>
            <GlassCard glowOnHover className="h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <ShieldCheck className="w-32 h-32 text-neon" />
              </div>

              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-neon/10 text-neon border border-neon/20 mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                
                <h3 className="font-heading text-2xl font-semibold mb-4 text-white">
                  İnovasyon: <span className="text-neon text-shadow-neon">CryoGuard</span>
                </h3>
                
                <p className="text-slate-300 mb-6 leading-relaxed">
                  Tardigradlar (su ayıları) ve Arktik balıkların dondurucu soğuklarda hayatta kalmasını sağlayan protein yapılarını "Deep-Tech" yapay zeka modelleriyle yeniden tasarladık.
                </p>

                <div className="bg-neon/5 border border-neon/10 rounded-lg p-4 flex items-start gap-4 mt-auto">
                  <Activity className="w-8 h-8 text-neon shrink-0" />
                  <div>
                    <h4 className="font-semibold text-neon mb-1">%100 Hücre Canlılığı</h4>
                    <p className="text-sm text-slate-400">Toksik kimyasalları tamamen ortadan kaldırarak sıfır hasar ve maksimum geri kazanım sağlayan <strong className="text-white">Akıllı Protein Teknolojisi.</strong></p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};