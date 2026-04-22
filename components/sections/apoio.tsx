"use client"

import { motion } from "framer-motion"
import { Utensils, ShieldAlert, FileX, Pill, Heart, Users } from "lucide-react"

const painPoints = [
  { icon: Utensils, text: "Stress na hora das refeições" },
  { icon: ShieldAlert, text: "Medo da criança não se nutrir bem" },
  { icon: FileX, text: "Tentativas frustradas com dietas prontas" },
  { icon: Pill, text: "Uso de suplementos sem orientação" },
  { icon: Heart, text: "Cansaço emocional" },
  { icon: Users, text: "Falta de profissionais que entendam neurodivergência" },
]

export function Apoio() {
  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-1 h-full bg-[#D4AF37]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-[#D4AF37]/50 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

          {/* Left: Title */}
          <motion.div
            className="lg:w-2/5 lg:sticky lg:top-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase">Você não está sozinha(o)</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#0A0A0A] uppercase leading-[0.95] mb-6">
              VOCÊ NÃO PRECISA PASSAR POR ISSO{" "}
              <span className="text-[#0F4C5C]">SOZINHA(O)</span>
            </h2>
            <p className="text-[#4a4a4a] text-lg leading-relaxed">
              Meu trabalho é <strong className="text-[#0F4C5C]">acolher sua família</strong> e construir um caminho possível, leve e eficiente.
            </p>
          </motion.div>

          {/* Right: Pain points */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#f0ede6]">
            {painPoints.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.text}
                  className="bg-white p-6 md:p-8 group hover:bg-[#0F4C5C] transition-colors duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * index }}
                >
                  <div className="w-10 h-10 bg-[#0F4C5C] group-hover:bg-[#D4AF37] flex items-center justify-center mb-4 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-[#D4AF37] group-hover:text-[#0A0A0A]" />
                  </div>
                  <p className="text-[#1a1a1a] group-hover:text-white font-medium text-base md:text-lg transition-colors duration-300">
                    {item.text}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
