"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import { BookOpen, MessageCircle } from "lucide-react"

export function HotmartSection() {
  return (
    <section className="py-20 md:py-32 bg-[#FAF9F6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase">Materiais</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#0A0A0A] uppercase leading-[0.95]">
            MATERIAIS<br />
            <span className="text-[#0F4C5C]">COMPLEMENTARES</span><br />
            <span className="text-[#D4AF37]">EXCLUSIVOS</span>
          </h2>
        </motion.div>

        {/* Products */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#e8e3da] mb-12">
          {CONFIG.hotmartProdutos.map((produto, index) => (
            <motion.div
              key={produto.titulo}
              className="bg-[#FAF9F6] p-6 md:p-8 flex flex-col group hover:bg-[#0F4C5C] transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
            >
              {/* Number */}
              <div className="text-5xl font-serif font-bold text-[#D4AF37]/15 group-hover:text-[#D4AF37]/30 mb-4 leading-none transition-colors">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="w-10 h-10 bg-[#0F4C5C] group-hover:bg-[#D4AF37] flex items-center justify-center mb-4 transition-colors duration-300">
                <BookOpen className="w-5 h-5 text-[#D4AF37] group-hover:text-[#0F4C5C]" />
              </div>

              <h3 className="font-bold text-[#0A0A0A] group-hover:text-white text-base mb-3 uppercase leading-tight flex-1 transition-colors duration-300">
                {produto.titulo}
              </h3>

              <p className="text-[#4a4a4a] group-hover:text-white/60 text-sm mb-6 leading-relaxed transition-colors duration-300">
                {produto.descricao}
              </p>

              <a
                href={CONFIG.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-5 py-3 bg-[#D4AF37]/10 group-hover:bg-[#D4AF37] border border-[#D4AF37]/30 group-hover:border-[#D4AF37] text-[#0F4C5C] group-hover:text-[#0A0A0A] font-bold text-xs tracking-widest uppercase transition-all duration-300"
              >
                Quero Adquirir
                <span>→</span>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <div className="flex items-center gap-3 text-[#4a4a4a]">
          <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0" />
          <p>Dúvidas sobre os produtos? Me chame no WhatsApp!</p>
        </div>
      </div>
    </section>
  )
}
