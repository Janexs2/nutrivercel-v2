"use client"

import { motion } from "framer-motion"
import { Youtube, Check } from "lucide-react"

const conteudos = [
  "Vídeos educativos sobre autismo e TDAH",
  "Dicas práticas de alimentação e nutrição",
  "Receitas adaptadas para crianças atípicas",
  "Depoimentos de famílias atendidas",
  "Orientações sobre suplementação",
  "Respostas para suas dúvidas frequentes",
]

export function YouTubeSection() {
  return (
    <section className="py-20 md:py-32 bg-[#0A0A0A] relative overflow-hidden">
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
            <span className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase">Conteúdo gratuito</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white uppercase leading-[0.95]">
            CONTEÚDO<br />
            EXCLUSIVO NO<br />
            <span className="text-[#FF0000]">YOUTUBE</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-white/10">
          {/* Video */}
          <motion.div
            className="aspect-video bg-black"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/VIDEO_ID"
              title="Canal YouTube - Autismo e Nutrição"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            className="bg-[#111] p-8 md:p-10 flex flex-col"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-[#FF0000] flex items-center justify-center">
                <Youtube className="w-6 h-6 text-white" />
              </div>
              <p className="text-white font-bold text-lg">Acesse nosso canal e encontre:</p>
            </div>

            <div className="grid gap-3 mb-8 flex-1">
              {conteudos.map((conteudo, index) => (
                <div key={index} className="flex items-center gap-3 text-white/70 group py-2 border-b border-white/5 last:border-0">
                  <div className="w-5 h-5 bg-[#D4AF37]/10 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[#D4AF37]" />
                  </div>
                  <span className="text-sm">{conteudo}</span>
                </div>
              ))}
            </div>

            <a
              href="https://www.youtube.com/@autismonutricaotea"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#FF0000] text-white font-bold text-sm tracking-widest uppercase hover:bg-[#cc0000] transition-all duration-300"
            >
              <Youtube className="w-5 h-5" />
              Acessar o Canal
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
