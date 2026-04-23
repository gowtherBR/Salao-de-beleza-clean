import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, waLink } from "../../data/salon";

const ease = [0.22, 1, 0.36, 1];

export default function Services() {
  return (
    <section
      id="servicos"
      data-testid="services-section"
      className="relative py-24 lg:py-36 bg-[#F9F6F0]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[1px] w-10 bg-[#D4AF37]" />
              <span className="overline">Serviços</span>
            </div>
            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-[64px] leading-[1.05] tracking-tight text-[#0A0A0A]">
              Serviços feitos para
              <br />
              <em className="italic text-[#D4AF37] font-normal">destacar</em>{" "}
              sua beleza.
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
            className="lg:col-span-5 text-[17px] leading-relaxed text-[#4A4A4A] font-light lg:pb-3"
          >
            Tudo o que você precisa para se sentir incrível, reunido em um só
            lugar. Experiência premium, cuidado no detalhe e resultados que
            elevam sua autoestima.
          </motion.p>
        </div>

        {/* Staggered bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-2">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            const staggered = i % 2 === 1 ? "lg:mt-16" : "";
            return (
              <motion.a
                key={s.title}
                href={waLink()}
                target="_blank"
                rel="noreferrer"
                data-testid={`service-card-${i}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease, delay: (i % 4) * 0.08 }}
                className={`group relative pt-10 pb-12 border-t border-[#D9C7B3] ${staggered}`}
              >
                <div className="flex items-start justify-between mb-8">
                  <Icon
                    size={32}
                    strokeWidth={1}
                    className="text-[#0A0A0A] group-hover:text-[#D4AF37] transition-colors duration-500"
                  />
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1}
                    className="text-[#6B6B6B] group-hover:text-[#D4AF37] group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-500"
                  />
                </div>
                <div className="text-[11px] tracking-[0.24em] uppercase text-[#D4AF37] mb-3">
                  0{i + 1}
                </div>
                <h3 className="font-serif-display text-2xl lg:text-[28px] leading-tight text-[#0A0A0A] mb-4">
                  {s.title}
                </h3>
                <p className="text-sm lg:text-[15px] leading-relaxed text-[#6B6B6B] font-light">
                  {s.desc}
                </p>
              </motion.a>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mt-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-10 border-t border-[#D9C7B3]"
        >
          <p className="font-serif-display italic text-2xl text-[#0A0A0A]">
            Não encontrou o que buscava? Converse com a gente.
          </p>
          <a
            href={waLink()}
            target="_blank"
            rel="noreferrer"
            data-testid="services-whatsapp-cta"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#0A0A0A] text-white hover:bg-[#D4AF37] transition-colors duration-500 text-xs tracking-[0.24em] uppercase"
          >
            Consultar no WhatsApp
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
