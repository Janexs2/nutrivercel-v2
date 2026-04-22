"use client"

import { motion } from "framer-motion"

const pilares = [
  { label: "Cognição", desc: "Melhora da função cognitiva e aprendizado" },
  { label: "Foco", desc: "Atenção e concentração sustentadas" },
  { label: "Comportamento", desc: "Redução de crises e regulação emocional" },
  { label: "Intestino", desc: "Eixo intestino-cérebro equilibrado" },
]

export function Neurosuplementacao() {
  return (
    <section className="py-20 md:py-32 bg-[#FAF9F6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-3 border border-[#D4AF37] px-5 py-2 mb-8">
            <div className="w-2 h-2 bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase">Metodologia Exclusiva</span>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 lg:items-end">
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#0A0A0A] uppercase leading-[0.95] lg:w-1/2">
              COM A{" "}
              <span className="text-[#0F4C5C]">NEURO-<br className="hidden sm:block" />SUPLE-<br className="hidden sm:block" />MENTAÇÃO</span>
            </h2>
            <p className="text-[#4a4a4a] text-lg leading-relaxed lg:w-1/2 lg:pb-4">
              Uma estratégia nutricional voltada para o equilíbrio e desempenho neurológico. Utilizamos vitaminas, minerais, ácidos graxos essenciais, aminoácidos e outros nutrientes fundamentais para favorecer o funcionamento saudável do cérebro.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#e8e3da] mb-12">
          {pilares.map((pilar, i) => (
            <motion.div
              key={pilar.label}
              className="bg-[#FAF9F6] p-6 md:p-8 group hover:bg-[#0F4C5C] transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
            >
              <div className="text-4xl font-serif font-bold text-[#D4AF37]/20 group-hover:text-[#D4AF37]/40 mb-4 transition-colors">
                {String(i + 1).padStart(2, "0")}
              </div>
              <p className="font-bold text-[#0A0A0A] group-hover:text-[#D4AF37] text-lg mb-2 transition-colors duration-300">{pilar.label}</p>
              <p className="text-[#4a4a4a] group-hover:text-white/70 text-sm leading-relaxed transition-colors duration-300">{pilar.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-[#4a4a4a] text-lg leading-relaxed border-l-4 border-[#D4AF37] pl-6">
            Tudo isso por meio de um atendimento personalizado, que enxerga a criança de forma integral, investigando causas e necessidades específicas, indo muito além de diagnósticos prontos e do uso isolado de medicações controladas.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
