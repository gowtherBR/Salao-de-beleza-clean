import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { GALLERY, SALON } from "../../data/salon";

const ease = [0.22, 1, 0.36, 1];

export default function Gallery() {
  return (
    <section
      id="galeria"
      data-testid="gallery-section"
      className="relative py-24 lg:py-36 bg-white"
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
              <span className="overline">Galeria</span>
            </div>
            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-[64px] leading-[1.05] tracking-tight text-[#0A0A0A]">
              Resultados que{" "}
              <em className="italic text-[#D4AF37] font-normal">
                falam por si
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
            <p className="text-[17px] leading-relaxed text-[#4A4A4A] font-light mb-5">
              Cada cliente é única — e cada transformação também. Veja alguns
              dos resultados reais feitos no salão.
            </p>
            <a
              href={SALON.instagramUrl}
              target="_blank"
              rel="noreferrer"
              data-testid="gallery-instagram-link"
              className="inline-flex items-center gap-3 text-sm text-[#0A0A0A] hover:text-[#D4AF37] transition-colors gold-underline"
            >
              <Instagram size={16} strokeWidth={1.5} />
              @{SALON.instagram}
            </a>
          </motion.div>
        </div>

        {/* Masonry editorial grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 auto-rows-[180px] md:auto-rows-[240px]">
          {GALLERY.map((g, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease, delay: (i % 4) * 0.08 }}
              data-testid={`gallery-item-${i}`}
              className={`hover-zoom relative ${
                g.span === "tall" ? "row-span-2" : "row-span-1"
              }`}
            >
              <img
                src={g.src}
                alt={g.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <span className="font-serif-display italic text-white text-lg">
                  {g.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
