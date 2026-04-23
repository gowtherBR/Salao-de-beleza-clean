import { motion } from "framer-motion";
import { Award, HeartHandshake, Gem } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];
const ABOUT_IMG =
  "https://customer-assets.emergentagent.com/job_alan-nicolau-salon/artifacts/69oaxi03_Um%20cabelo%20iluminado%20pra%20essa%20maravilhosa%20%21%20%40palomabianque.jpg";

const PILLARS = [
  {
    icon: HeartHandshake,
    title: "Atendimento próximo",
    desc: "Cada cliente é ouvida e compreendida antes de qualquer procedimento.",
  },
  {
    icon: Gem,
    title: "Produtos premium",
    desc: "Trabalhamos apenas com marcas de alta qualidade e linhas profissionais.",
  },
  {
    icon: Award,
    title: "Resultados impecáveis",
    desc: "Mais de 280 clientes avaliam nossa excelência com nota 4,9.",
  },
];

export default function About() {
  return (
    <section
      id="sobre"
      data-testid="about-section"
      className="relative py-24 lg:py-36 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Left image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease }}
          className="lg:col-span-5 relative"
        >
          <div className="hover-zoom">
            <img
              src={ABOUT_IMG}
              alt="Interior do salão"
              className="w-full aspect-[4/5] object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 lg:-right-10 bg-[#0A0A0A] text-white px-8 py-6">
            <div className="font-serif-display text-5xl leading-none text-[#D4AF37]">
              4,9
            </div>
            <div className="text-[11px] tracking-[0.2em] uppercase mt-2 text-white/80">
              Avaliação média
              <br />
              dos clientes
            </div>
          </div>
          <div className="hidden lg:block absolute -top-6 -left-6 font-serif-display italic text-[140px] leading-none text-[#EAD9C9] pointer-events-none select-none">
            A
          </div>
        </motion.div>

        {/* Right text */}
        <div className="lg:col-span-7 lg:pl-6 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="h-[1px] w-10 bg-[#D4AF37]" />
              <span className="overline">Sobre o Stúdio</span>
            </div>
            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.1] tracking-tight text-[#0A0A0A]">
              Mais do que um salão.
              <br />
              Uma{" "}
              <em className="italic text-[#D4AF37] font-normal">experiência</em>{" "}
              de transformação.
            </h2>

            <div className="gold-line my-10 max-w-xs" />

            <div className="space-y-6 text-[17px] leading-relaxed text-[#4A4A4A] font-light max-w-2xl">
              <p>
                No Stúdio Alan Nicolau, cada detalhe é pensado para valorizar o
                que você tem de mais único:{" "}
                <span className="text-[#0A0A0A]">sua beleza</span>.
              </p>
              <p>
                Com um atendimento próximo, profissional e altamente
                personalizado, nosso objetivo vai além de entregar um serviço —
                nós criamos experiências que elevam sua autoestima e destacam
                sua melhor versão.
              </p>
              <p>
                Reconhecido pela excelência e cuidado, o salão já conquistou a
                confiança de clientes que buscam qualidade, sofisticação e
                resultados que realmente fazem diferença.
              </p>
              <p className="font-serif-display italic text-2xl text-[#0A0A0A] pt-2">
                Aqui, você não é só mais uma cliente. Você é prioridade.
              </p>
            </div>

            {/* Pillars */}
            <div className="mt-14 grid sm:grid-cols-3 gap-8">
              {PILLARS.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, ease, delay: i * 0.1 }}
                  data-testid={`pillar-${i}`}
                  className="border-t border-[#EAD9C9] pt-5"
                >
                  <p.icon
                    size={22}
                    strokeWidth={1}
                    className="text-[#D4AF37] mb-4"
                  />
                  <h4 className="font-serif-display text-xl text-[#0A0A0A] mb-2">
                    {p.title}
                  </h4>
                  <p className="text-sm text-[#6B6B6B] font-light leading-relaxed">
                    {p.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
