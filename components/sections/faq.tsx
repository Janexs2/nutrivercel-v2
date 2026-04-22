"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqItems = [
  { pergunta: "O atendimento é online?", resposta: "Sim. Atendo famílias de todo Brasil e Brasileiros fora do Brasil." },
  { pergunta: "Criança que só come poucos alimentos pode melhorar?", resposta: "Sim. Com investigação, suplementação, estratégia, paciência e acompanhamento adequado." },
  { pergunta: "Você passa suplementos?", resposta: "Sim. Quando há necessidade individual avaliada em consulta." },
  { pergunta: "Precisa levar exames?", resposta: "Se tiver, ótimo. Se não tiver, avaliamos na consulta a necessidade." },
  { pergunta: "Atende adolescentes e adultos com TDAH?", resposta: "Sim." },
  { pergunta: "Com qual frequência devo marcar?", resposta: "Em média a cada 3 meses, conforme evolução." },
]

export function FAQ() {
  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative number */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[20rem] font-serif font-bold text-[#0F4C5C]/[0.03] leading-none select-none pointer-events-none hidden lg:block">
        ?
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left */}
          <motion.div
            className="lg:w-2/5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase">Dúvidas</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#0A0A0A] uppercase leading-[0.95]">
              PERGUNTAS<br />
              <span className="text-[#0F4C5C]">FREQUENTES</span>
            </h2>
          </motion.div>

          {/* Right: Accordion */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Accordion type="single" collapsible>
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-b border-[#e5e5e5]"
                >
                  <AccordionTrigger className="text-left font-bold text-[#1a1a1a] hover:text-[#0F4C5C] hover:no-underline py-6 text-base md:text-lg">
                    <span className="flex items-center gap-4">
                      <span className="text-[#D4AF37] font-mono text-sm font-bold shrink-0">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.pergunta}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-[#4a4a4a] pb-6 leading-relaxed text-base pl-10">
                    {item.resposta}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
