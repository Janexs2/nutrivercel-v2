"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import { Check } from "lucide-react"

const checklist = [
  "Eixo intestino-cérebro desregulado",
  "Seletividade alimentar intensa",
  "Recusa de frutas, verduras e proteínas",
  "Constipação, intestino preso ou diarreia frequente",
  "Irritabilidade e agitação",
  "Dificuldade de foco e atenção",
  "Sono ruim ou despertares noturnos",
  "Baixa imunidade",
  "Suspeita de deficiência nutricional",
  "Dificuldade de crescimento ou baixo peso",
  "Necessidade de suplementação correta",
]

export function Abordagem() {
  return (
    <section id="abordagem" className="py-20 md:py-32 bg-[#0A0A0A] relative overflow-hidden">
      {/* Gradient accent */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(ellipse at top right, rgba(15,76,92,0.6) 0%, transparent 60%),
                            radial-gradient(ellipse at bottom left, rgba(212,175,55,0.08) 0%, transparent 50%)`
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase">Para quem é</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white uppercase leading-[0.95]">
            PARA QUEM É<br />
            ESSE{" "}
            <span className="text-[#D4AF37]">ATENDIMENTO?</span>
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left: Intro */}
          <motion.div
            className="lg:w-1/3"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              Se você é mãe ou pai atípico e seu filho apresenta algum dos sinais abaixo, esse acompanhamento foi criado para você.
            </p>
            <p className="text-white font-bold text-xl mb-10 border-l-4 border-[#D4AF37] pl-4">
              Então esse acompanhamento pode ajudar muito.
            </p>
            <a
              href={CONFIG.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-[#D4AF37] text-[#0A0A0A] font-bold text-sm tracking-widest uppercase hover:bg-white transition-all duration-300"
            >
              Quero Agendar Agora
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
          </motion.div>

          {/* Right: Checklist */}
          <motion.div
            className="flex-1 grid grid-cols-1 gap-0 border border-white/10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            {checklist.map((item, index) => (
              <motion.div
                key={item}
                className="flex items-center gap-4 px-6 py-4 border-b border-white/10 last:border-0 group hover:bg-white/5 transition-colors duration-200"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.04 * index }}
              >
                <div className="shrink-0 w-6 h-6 bg-[#D4AF37]/10 border border-[#D4AF37]/40 flex items-center justify-center group-hover:bg-[#D4AF37] transition-colors duration-200">
                  <Check className="w-3.5 h-3.5 text-[#D4AF37] group-hover:text-[#0A0A0A]" />
                </div>
                <span className="text-white/70 group-hover:text-white text-base transition-colors duration-200">{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
