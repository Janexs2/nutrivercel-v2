"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import { Check } from "lucide-react"

const evaluationItems = [
  "Histórico clínico",
  "Exames laboratoriais",
  "Sintomas gastrointestinais",
  "Comportamento alimentar",
  "Rotina da família",
  "Sensibilidades sensoriais",
  "Sono e comportamento",
  "Necessidade de suplementação",
]

export function Conexao() {
  return (
    <section className="py-20 md:py-32 bg-[#0F4C5C] relative overflow-hidden">
      {/* Accent lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-[#D4AF37]/50 via-[#D4AF37]/20 to-transparent" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 40px,
            rgba(255,255,255,0.5) 40px,
            rgba(255,255,255,0.5) 41px
          )`
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase">Como funciona</span>
            <div className="w-12 h-px bg-[#D4AF37]" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white uppercase leading-[0.95] mb-4">
            CONSULTA<br />
            <span className="text-[#D4AF37]">INDIVIDUALIZADA</span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Cada criança é única. Por isso, o plano também precisa ser.
          </p>
        </motion.div>

        {/* Two column layout */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          {/* Evaluation items */}
          <motion.div
            className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="col-span-full bg-[#0a3a47] px-6 py-4">
              <p className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase">Na avaliação, analiso:</p>
            </div>
            {evaluationItems.map((item, i) => (
              <div key={item} className="bg-[#0a3a47] px-6 py-4 flex items-center gap-3 group hover:bg-[#D4AF37]/10 transition-colors">
                <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-white/80 text-sm md:text-base">{item}</span>
              </div>
            ))}
          </motion.div>

          {/* Right info */}
          <motion.div
            className="lg:w-2/5 flex flex-col gap-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="bg-[#D4AF37] p-6 md:p-8">
              <p className="text-[#0A0A0A] font-bold text-lg leading-relaxed">
                Depois disso, você recebe um plano estratégico totalmente personalizado.
              </p>
            </div>

            <div className="border border-white/20 p-6 md:p-8">
              <p className="text-white/70 leading-relaxed text-sm md:text-base">
                Entre uma consulta e outra,{" "}
                <span className="text-[#D4AF37] font-semibold">meu WhatsApp estará sempre disponível</span>{" "}
                para tirar dúvidas e acompanhar a evolução do seu filho, oferecendo todo o apoio e confiança para vocês.
              </p>
            </div>

            <a
              href={CONFIG.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-[#0F4C5C] font-bold text-sm tracking-widest uppercase hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-300 w-full"
            >
              Agendar Consulta Agora
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
