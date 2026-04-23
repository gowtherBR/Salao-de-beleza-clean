import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { waLink } from "../../data/salon";

const HERO_IMG =
  "https://customer-assets.emergentagent.com/job_alan-nicolau-salon/artifacts/jw1k2ep2_Dia%20de%20grava%C3%A7%C3%A3o%20aqui%20no%20studio%20%21%20BREVE%20NOVIDADES%21%21%21%21%20%281%29.jpg";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative min-h-[100svh] w-full bg-[#FFFFFF] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 min-h-[100svh] pt-28 lg:pt-20">
        {/* Left copy */}
        <div className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-10 lg:pl-16 lg:pr-10 py-16 lg:py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="flex items-center gap-3 mb-10"
          >
            <span className="h-[1px] w-10 bg-[#D4AF37]" />
            <span className="overline">Pouso Alegre · Desde sempre seu</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.1 }}
            className="font-serif-display text-[38px] sm:text-6xl lg:text-[84px] leading-[1.02] tracking-[-0.02em] text-[#0A0A0A]"
          >
            Realce sua beleza
            <br />
            com quem{" "}
            <em className="italic text-[#D4AF37] font-normal">entende</em>
            <br />
            de transformação.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.35 }}
            className="mt-8 max-w-xl text-[17px] leading-relaxed text-[#4A4A4A] font-light"
          >
            Cabelo, maquiagem e estética com alto padrão em Pouso Alegre.
            Sinta-se ainda mais confiante, elegante e poderosa em cada detalhe.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.5 }}
            className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-5"
          >
            <a
              href={waLink()}
              target="_blank"
              rel="noreferrer"
              data-testid="hero-whatsapp-cta"
              className="group inline-flex items-center gap-4 bg-[#0A0A0A] text-white px-8 py-5 hover:bg-[#D4AF37] transition-colors duration-500"
            >
              <span className="text-xs tracking-[0.24em] uppercase">
                Agendar horário no WhatsApp
              </span>
              <ArrowRight
                size={18}
                strokeWidth={1.5}
                className="transition-transform duration-500 group-hover:translate-x-1"
              />
            </a>

            <div className="flex items-center gap-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-[#D4AF37] text-[#D4AF37]"
                  />
                ))}
              </div>
              <span className="text-xs text-[#4A4A4A] tracking-wide">
                <strong className="text-[#0A0A0A] font-medium">4,9</strong>{" "}
                de avaliações dos clientes
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease, delay: 0.8 }}
            className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] tracking-[0.2em] uppercase text-[#6B6B6B]"
          >
            <span>Atendimento personalizado</span>
            <span className="h-1 w-1 bg-[#D4AF37] rounded-full" />
            <span>Profissionais especializados</span>
            <span className="h-1 w-1 bg-[#D4AF37] rounded-full" />
            <span>Experiência premium</span>
          </motion.div>
        </div>

        {/* Right image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease }}
          className="lg:col-span-5 relative min-h-[480px] lg:min-h-full"
        >
          <div className="absolute inset-0 lg:left-4">
            <img
              src={HERO_IMG}
              alt="Alan Nicolau — Stúdio Alan Nicolau em Pouso Alegre"
              className="w-full h-full object-cover object-[70%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </div>
          {/* Decorative gold corner */}
          <div className="hidden lg:block absolute top-10 right-10 text-right">
            <div className="font-serif-display italic text-white/95 text-2xl drop-shadow">
              est. Pouso Alegre
            </div>
            <div className="h-[1px] w-20 bg-[#D4AF37] mt-2 ml-auto" />
          </div>
          {/* Floating mini card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.9 }}
            className="hidden lg:block absolute -left-10 bottom-14 bg-white px-7 py-6 border border-[#EAD9C9] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.25)] max-w-[260px]"
          >
            <div className="overline mb-2">Transformação</div>
            <p className="font-serif-display text-xl leading-snug text-[#0A0A0A]">
              “Uma experiência que eleva sua melhor versão.”
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <div className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 items-center gap-3 text-[10px] tracking-[0.3em] uppercase text-[#6B6B6B]">
        <span>Role</span>
        <span className="h-[1px] w-12 bg-[#D4AF37]" />
      </div>
    </section>
  );
}
