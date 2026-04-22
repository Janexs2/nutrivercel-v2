"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import Image from "next/image"
import { MapPin, ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col bg-[#0A0A0A] overflow-hidden">

      {/* Bold diagonal background accent */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#0F4C5C] opacity-90" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 80%, rgba(212,175,55,0.08) 0%, transparent 50%),
                              radial-gradient(circle at 80% 20%, rgba(15,76,92,0.3) 0%, transparent 50%)`
          }}
        />
        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Top bar */}
      <motion.div
        className="relative z-10 py-5 px-6 md:px-12 lg:px-16 flex items-center justify-between border-b border-white/5"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-[#D4AF37] flex items-center justify-center">
            <span className="text-sm font-bold text-[#D4AF37] font-serif">JM</span>
          </div>
          <div>
            <p className="text-white font-bold text-sm tracking-wider uppercase">Joice Mazzini</p>
            <p className="text-white/40 text-xs tracking-widest uppercase">Nutrição Funcional</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-4 py-2 rounded-full">
          <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
          <span className="text-[#D4AF37] text-xs font-bold tracking-widest uppercase">Vagas Abertas</span>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="flex-1 flex items-center relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-10 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

            {/* Text */}
            <motion.div
              className="flex-1 text-center lg:text-left order-2 lg:order-1"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 mb-6">
                <div className="h-px w-8 bg-[#D4AF37]" />
                <span className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase">
                  Especialista em TEA &amp; TDAH
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.95] mb-6 text-white uppercase">
                <span className="block">AUTISMO</span>
                <span className="block text-[#D4AF37]">&amp; NUTRIÇÃO</span>
                <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-sans font-light text-white/60 mt-2">
                  Da Teoria à Prática
                </span>
              </h1>

              <p className="text-lg md:text-xl text-white/70 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Seu filho pode evoluir muito mais com a nutrição certa. Atendimento especializado em Autismo, TDAH, seletividade alimentar e suplementação individualizada.
              </p>

              <div className="flex items-center justify-center lg:justify-start gap-2 mb-10 text-white/40">
                <MapPin className="w-4 h-4 shrink-0" />
                <span className="text-sm">Atendimento online · Todo o Brasil e mundo</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href={CONFIG.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#D4AF37] text-[#0A0A0A] font-bold rounded-none hover:bg-white transition-all duration-300 text-sm tracking-widest uppercase"
                >
                  Agendar Consulta
                  <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                </a>
                <a
                  href="#sobre"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white/70 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-300 text-sm tracking-widest uppercase rounded-none"
                >
                  Conheça meu trabalho
                </a>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              className="relative flex-shrink-0 order-1 lg:order-2"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              {/* Mobile circular */}
              <div className="lg:hidden w-40 h-40 rounded-full overflow-hidden border-2 border-[#D4AF37] mx-auto">
                <Image
                  src={CONFIG.fotoCircular}
                  alt={CONFIG.nome}
                  width={160}
                  height={160}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>

              {/* Desktop large */}
              <div className="hidden lg:block relative">
                {/* Accent frame */}
                <div className="absolute -top-4 -left-4 w-full h-full border-2 border-[#D4AF37]/30" />
                <div className="absolute -bottom-4 -right-4 w-full h-full border border-white/10" />
                <div className="relative w-[340px] xl:w-[400px] aspect-[3/4] overflow-hidden bg-[#0F4C5C]">
                  <Image
                    src={CONFIG.fotoHero}
                    alt={CONFIG.nome}
                    fill
                    className="object-cover"
                    priority
                  />
                  {/* Bottom overlay badge */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0A0A0A] to-transparent p-6">
                    <p className="text-white font-bold text-lg">{CONFIG.nome}</p>
                    <p className="text-[#D4AF37] text-sm font-medium">{CONFIG.crn}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="relative z-10 flex justify-center pb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        >
          <ArrowDown className="w-5 h-5 text-white/20" />
        </motion.div>
      </motion.div>
    </section>
  )
}
