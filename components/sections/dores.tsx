"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"

const sintomas = [
  "comunicação", "sono", "seletividade", "hiperatividade",
  "falta de foco", "comportamentos desafiadores", "constipação", "dores abdominais"
]

export function Dores() {
  return (
    <section className="py-20 md:py-32 bg-[#0F4C5C] relative overflow-hidden">
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px'
        }}
      />

      {/* Large decorative number */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[20rem] font-serif font-bold text-white/[0.03] leading-none select-none pointer-events-none pr-8 hidden lg:block">
        01
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <div className="max-w-4xl">
          {/* Section label */}
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase">A Raiz do Problema</span>
          </motion.div>

          <motion.h2
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[0.95] mb-10 uppercase"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Se você sente<br />
            que já tentou<br />
            <span className="text-[#D4AF37]">de tudo...</span>
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-white/70 mb-8 max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Talvez exista algo importante sendo ignorado: as causas orgânicas por trás dos sintomas. Muitas vezes, terapias e tratamentos têm resultados limitados porque questões como alterações intestinais, dificuldades metabólicas, inflamações, deficiências nutricionais e desequilíbrios do organismo não estão sendo investigados.
          </motion.p>

          {/* Quote block */}
          <motion.div
            className="border-l-4 border-[#D4AF37] pl-6 mb-12"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <p className="font-serif text-xl md:text-2xl text-[#D4AF37] italic">
              "Eu não trato o autismo.<br />Eu trato a criança, adolescente e adulto autista."
            </p>
          </motion.div>

          {/* Symptoms */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-white/40 text-xs font-bold tracking-[0.3em] uppercase mb-4">Sintomas tratáveis</p>
            <div className="flex flex-wrap gap-2">
              {sintomas.map((sintoma, i) => (
                <span
                  key={sintoma}
                  className="border border-white/20 text-white/70 px-4 py-2 text-sm font-medium hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors duration-300"
                >
                  {sintoma}
                </span>
              ))}
            </div>
          </motion.div>

          <a
            href={CONFIG.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[#D4AF37] text-[#0A0A0A] font-bold text-sm tracking-widest uppercase hover:bg-white transition-all duration-300"
          >
            Agendar Minha Consulta
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
