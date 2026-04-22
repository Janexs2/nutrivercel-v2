"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import { Instagram, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] relative overflow-hidden">
      {/* CTA block */}
      <div className="bg-[#D4AF37] py-20 md:py-28 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 20px,
              rgba(0,0,0,0.3) 20px,
              rgba(0,0,0,0.3) 21px
            )`
          }}
        />
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-[#0A0A0A]/60 text-xs font-bold tracking-[0.4em] uppercase mb-4">Dê o próximo passo</p>
            <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#0A0A0A] uppercase leading-[0.95] mb-8">
              SEU FILHO MERECE<br />
              UM ACOMPANHAMENTO<br />
              ESPECIALIZADO
            </h3>
            <p className="text-[#0A0A0A]/70 text-lg mb-10 max-w-xl mx-auto">
              Você não precisa testar tudo sozinha(o). Receba orientação segura, individualizada e acolhedora.
            </p>
            <a
              href={CONFIG.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-10 py-5 bg-[#0A0A0A] text-white font-bold text-sm tracking-widest uppercase hover:bg-[#0F4C5C] transition-all duration-300"
            >
              Agende Sua Consulta Agora
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Footer bottom */}
      <div className="py-12 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border border-[#D4AF37]/40 flex items-center justify-center">
              <span className="text-xs font-bold text-[#D4AF37] font-serif">JM</span>
            </div>
            <div>
              <p className="text-white/80 text-sm font-bold">{CONFIG.nome}</p>
              <p className="text-white/30 text-xs">{CONFIG.crn}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <a
              href={CONFIG.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] text-white/40 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={CONFIG.youtubeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-[#FF0000] hover:text-[#FF0000] text-white/40 transition-all duration-300"
              aria-label="YouTube"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>

          <p className="text-white/20 text-xs text-center sm:text-right">
            Nutrição Funcional &copy; 2025 · Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
