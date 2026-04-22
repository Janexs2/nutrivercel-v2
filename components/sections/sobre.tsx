"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import Image from "next/image"

const credenciais = [
  "13 anos de experiência em nutrição clínica funcional",
  "Mãe atípica — mãe do Frederico (TEA)",
  "Pós-graduada em TEA, TDAH e Seletividade Alimentar",
  "Formada na 1ª turma da 1ª pós do Brasil na área",
  "Mentoria internacional — Portugal",
  "Academia Nutrição e Autismo",
]

export function Sobre() {
  return (
    <section id="sobre" className="py-20 md:py-32 bg-[#FAF9F6] relative overflow-hidden">
      {/* Large watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="text-[12rem] md:text-[18rem] font-serif font-bold text-[#0F4C5C]/[0.04] leading-none select-none whitespace-nowrap">
          JOICE
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="w-12 h-px bg-[#D4AF37]" />
          <span className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase">Quem está por trás</span>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          {/* Image column */}
          <motion.div
            className="lg:w-2/5 flex flex-col items-center lg:items-start"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Badge */}
            <div className="inline-block bg-[#D4AF37] text-[#0A0A0A] px-5 py-2 text-xs font-bold tracking-[0.3em] uppercase mb-6">
              MUITO PRAZER!
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#0A0A0A] uppercase leading-tight mb-8 text-center lg:text-left">
              ME CHAMO<br />
              <span className="text-[#0F4C5C]">JOICE LIERMANN</span><br />
              MAZZINI.
            </h2>

            <div className="relative w-full max-w-xs">
              <div className="absolute -top-3 -left-3 w-full h-full border-2 border-[#D4AF37]/30" />
              <div className="relative overflow-hidden bg-[#0F4C5C]">
                <Image
                  src={CONFIG.fotoPessoal}
                  alt={CONFIG.nome}
                  width={320}
                  height={400}
                  className="object-cover w-full h-auto"
                />
              </div>
              <div className="bg-[#0F4C5C] px-4 py-3 mt-0">
                <p className="text-white font-bold">{CONFIG.nome}</p>
                <p className="text-[#D4AF37] text-sm">{CONFIG.crn}</p>
              </div>
            </div>
          </motion.div>

          {/* Text column */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Credentials list */}
            <div className="grid grid-cols-1 gap-3 mb-10">
              {credenciais.map((item, i) => (
                <div key={i} className="flex items-center gap-4 py-3 border-b border-[#e5e0d5]">
                  <div className="w-6 h-6 bg-[#D4AF37] flex items-center justify-center shrink-0 text-[#0A0A0A] text-xs font-bold">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span className="text-[#1a1a1a] font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* Bio paragraphs */}
            <div className="space-y-5 text-[#4a4a4a] leading-relaxed">
              <p>
                Sou nutricionista clínica funcional há 13 anos, formada pela Universidade do Vale do Itajaí (UNIVALI), mãe atípica, pós-graduada em nutrição funcional e terapia alimentar no autismo (TEA), TDAH e Seletividade alimentar.
              </p>
              <p>
                Cheguei até o universo da neurodivergência através do diagnóstico do meu filho {CONFIG.filhoNome}. Quando recebemos o diagnóstico, pouco se falava em Nutrição e suplementação no autismo e TDAH. Com isso, busquei cursos e mentoria fora do Brasil (Portugal) e, após, fiz curso na Academia Nutrição e Autismo.
              </p>
              <p>
                Durante esse processo, fui investigando, atendendo o {CONFIG.filhoNome} e, com isso, ajustando muitas das crises e comportamentos que eram atribuídos apenas ao diagnóstico, mas que na verdade eram alterações orgânicas.
              </p>
              <p className="text-[#0A0A0A] font-semibold border-l-4 border-[#D4AF37] pl-4">
                Minha missão é ajudar famílias atípicas a encontrarem mais qualidade de vida através da alimentação e da nutrição funcional personalizada.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
