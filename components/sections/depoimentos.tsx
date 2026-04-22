"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"

export function Depoimentos() {
  return (
    <section className="py-20 md:py-32 bg-[#0A0A0A] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(ellipse at center, rgba(15,76,92,0.4) 0%, transparent 70%)`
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
            <span className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase">Resultados Reais</span>
            <div className="w-12 h-px bg-[#D4AF37]" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white uppercase leading-[0.95]">
            VEJA O QUE FAMÍLIAS<br />
            <span className="text-[#D4AF37]">COMPARTILHAM</span><br />
            <span className="text-white/50 text-2xl sm:text-3xl font-sans font-light tracking-wide">sobre suas transformações</span>
          </h2>
        </motion.div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 mb-12">
          {CONFIG.depoimentos.map((depoimento, index) => (
            <motion.div
              key={index}
              className="bg-[#0A0A0A] hover:bg-[#0F4C5C]/30 transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
            >
              {/* WhatsApp header */}
              <div className="bg-[#075E54] px-5 py-4 flex items-center gap-3">
                <div className="w-8 h-8 bg-white/20 flex items-center justify-center shrink-0">
                  <span className="text-white text-xs font-bold">{depoimento.nome.charAt(0)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm truncate">{depoimento.nome}</p>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                    <p className="text-white/60 text-xs">online</p>
                  </div>
                </div>
              </div>
              {/* Message */}
              <div className="p-5 bg-[#1a1a1a] min-h-[160px]">
                <div className="bg-white/10 rounded-tr-2xl rounded-b-2xl p-4 max-w-[92%]">
                  <p className="text-white/80 text-sm leading-relaxed">{depoimento.texto}</p>
                  <span className="text-white/30 text-xs block text-right mt-2">10:30 ✓✓</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href={CONFIG.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-[#D4AF37] text-[#0A0A0A] font-bold text-sm tracking-widest uppercase hover:bg-white transition-all duration-300"
          >
            Agendar Minha Consulta Agora
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
