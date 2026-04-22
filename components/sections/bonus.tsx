"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import { Gift } from "lucide-react"
import Image from "next/image"

export function Bonus() {
  const bonusWhatsappLink = `https://wa.me/55XXXXXXXXXXX?text=${encodeURIComponent("Olá, Dra. Joice! Vim pela página e gostaria de receber o Ebook de Receitas. Quero melhorar a alimentação do meu filho(a).")}`

  return (
    <section className="py-20 md:py-32 bg-[#0F4C5C] relative overflow-hidden">
      {/* Diagonal texture */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 30px,
            rgba(212,175,55,0.8) 30px,
            rgba(212,175,55,0.8) 31px
          )`
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        {/* Label */}
        <motion.div
          className="flex items-center gap-3 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="w-8 h-8 bg-[#D4AF37] flex items-center justify-center">
            <Gift className="w-4 h-4 text-[#0F4C5C]" />
          </div>
          <div className="h-px flex-1 bg-[#D4AF37]/30" />
          <span className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase">Bônus Exclusivo</span>
          <div className="h-px flex-1 bg-[#D4AF37]/30" />
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Book image */}
          <motion.div
            className="lg:w-1/3 flex justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full border border-[#D4AF37]/30" />
              <div className="w-44 md:w-56 overflow-hidden shadow-2xl">
                <Image
                  src={CONFIG.ebookImage}
                  alt="E-book Receitas para Crianças Atípicas"
                  width={224}
                  height={298}
                  className="object-cover w-full h-auto"
                />
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white uppercase leading-[0.95] mb-6">
              <span className="text-[#D4AF37]">BÔNUS ESPECIAL:</span><br />
              E-BOOK RECEITAS<br />
              PARA CRIANÇAS ATÍPICAS
            </h3>

            <div className="h-px bg-[#D4AF37]/30 mb-6" />

            <p className="text-white/70 leading-relaxed mb-4">
              Receba de presente após a primeira consulta nosso e-book de receitas sem glúten e sem caseína, desenvolvido especialmente para crianças autistas ou TDAH.
            </p>

            <div className="bg-white/5 border border-white/10 px-5 py-4 mb-8">
              <p className="text-white/60 text-sm">
                Leites vegetais para crianças atípicas, com alergias alimentares, APLV ou intolerância a lactose + 13 sucos detox simples e rápidos
              </p>
            </div>

            <a
              href={bonusWhatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-[#D4AF37] text-[#0A0A0A] font-bold text-sm tracking-widest uppercase hover:bg-white transition-all duration-300"
            >
              Quero Meu Bônus
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
