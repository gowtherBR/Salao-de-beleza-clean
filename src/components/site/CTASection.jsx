import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { waLink } from "../../data/salon";

const ease = [0.22, 1, 0.36, 1];
const BG =
  "https://customer-assets.emergentagent.com/job_alan-nicolau-salon/artifacts/fr9bd3tf_Enrolando%20ou%20liso%20%20Qual%20vcs%20preferem%20%20%281%29.jpg";

export default function CTASection() {
  return (
    <section
      data-testid="cta-section"
      className="relative py-28 lg:py-40 bg-[#0A0A0A] text-white overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${BG})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/90 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease }}
          className="lg:col-span-8"
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="h-[1px] w-10 bg-[#D4AF37]" />
            <span className="overline">Sua transformação começa aqui</span>
          </div>

          <h2 className="font-serif-display text-4xl sm:text-6xl lg:text-[80px] leading-[1.02] tracking-tight">
            Agende seu horário e viva
            <br />
            sua{" "}
            <em className="italic text-[#D4AF37] font-normal">melhor versão</em>
            .
          </h2>

          <p className="mt-10 text-[17px] leading-relaxed text-white/70 font-light max-w-xl">
            Seu momento de cuidado, autoestima e transformação começa aqui.
            Garanta seu horário agora mesmo e viva uma experiência que vai muito
            além da beleza.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
          className="lg:col-span-4 flex flex-col gap-6"
        >
          <a
            href={waLink()}
            target="_blank"
            rel="noreferrer"
            data-testid="cta-whatsapp"
            className="group inline-flex items-center justify-between bg-[#D4AF37] text-[#0A0A0A] px-8 py-6 hover:bg-white transition-colors duration-500"
          >
            <span className="text-xs tracking-[0.24em] uppercase font-medium">
              Agendar pelo WhatsApp
            </span>
            <ArrowRight
              size={20}
              strokeWidth={1.5}
              className="transition-transform duration-500 group-hover:translate-x-1"
            />
          </a>
          <div className="flex items-center gap-3 text-white/70 text-sm">
            <Clock size={16} strokeWidth={1.2} className="text-[#D4AF37]" />
            <span>Horários limitados por dia</span>
          </div>
          <div className="pt-6 border-t border-white/15 text-[11px] tracking-[0.24em] uppercase text-white/50">
            Pouso Alegre — MG · Atendimento com horário agendado
          </div>
        </motion.div>
      </div>
    </section>
  );
}
