import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "../../data/salon";

const ease = [0.22, 1, 0.36, 1];

export default function SocialProof() {
  return (
    <section
      id="depoimentos"
      data-testid="social-proof-section"
      className="relative py-24 lg:py-36 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[1px] w-10 bg-[#D4AF37]" />
              <span className="overline">Prova Social</span>
            </div>
            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-[64px] leading-[1.05] tracking-tight text-[#0A0A0A]">
              Quem conhece,{" "}
              <em className="italic text-[#D4AF37] font-normal">
                recomenda
              </em>
              .
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
            className="lg:col-span-5 lg:pb-4"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-serif-display text-6xl text-[#0A0A0A]">
                4,9
              </span>
              <div>
                <div className="flex gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-[#D4AF37] text-[#D4AF37]"
                    />
                  ))}
                </div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#6B6B6B]">
                  avaliação dos clientes
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease, delay: i * 0.1 }}
              data-testid={`testimonial-${i}`}
              className={`relative p-10 border border-[#EAD9C9] bg-[#F9F6F0] ${
                i === 1 ? "md:translate-y-8" : ""
              }`}
            >
              <Quote
                size={28}
                strokeWidth={1}
                className="text-[#D4AF37] mb-5"
              />
              <blockquote className="font-serif-display text-xl lg:text-[22px] leading-snug text-[#0A0A0A] italic">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-[#D9C7B3] flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-[#0A0A0A]">
                    {t.name}
                  </div>
                  <div className="text-[11px] tracking-[0.18em] uppercase text-[#6B6B6B] mt-1">
                    {t.service}
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      size={11}
                      className="fill-[#D4AF37] text-[#D4AF37]"
                    />
                  ))}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Marquee trust */}
        <div className="mt-24 border-y border-[#EAD9C9] py-6 overflow-hidden">
          <div className="marquee-track flex gap-16 whitespace-nowrap font-serif-display text-[#0A0A0A] text-2xl">
            {[...Array(2)].map((_, k) => (
              <div key={k} className="flex gap-16 shrink-0">
                <span>★ Especialista em Ruivas</span>
                <span className="text-[#D4AF37]">·</span>
                <span>Noivas & Eventos</span>
                <span className="text-[#D4AF37]">·</span>
                <span>Maquiagem Profissional</span>
                <span className="text-[#D4AF37]">·</span>
                <span>Transformações Reais</span>
                <span className="text-[#D4AF37]">·</span>
                <span>Pouso Alegre — MG</span>
                <span className="text-[#D4AF37]">·</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
