import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Instagram, Facebook } from "lucide-react";
import { SALON, waLink } from "../../data/salon";

const ease = [0.22, 1, 0.36, 1];

export default function Contact() {
  const mapSrc =
    "https://www.google.com/maps?q=" +
    encodeURIComponent(
      `${SALON.address}, ${SALON.city}`
    ) +
    "&output=embed";

  return (
    <section
      id="contato"
      data-testid="contact-section"
      className="relative py-24 lg:py-36 bg-[#F9F6F0]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease }}
          className="lg:col-span-5 flex flex-col"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-10 bg-[#D4AF37]" />
            <span className="overline">Contato</span>
          </div>
          <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.05] tracking-tight text-[#0A0A0A]">
            Estamos prontos para{" "}
            <em className="italic text-[#D4AF37] font-normal">te atender</em>.
          </h2>

          <div className="mt-12 space-y-10">
            <div className="flex gap-5">
              <MapPin
                size={22}
                strokeWidth={1}
                className="text-[#D4AF37] shrink-0 mt-1"
              />
              <div>
                <div className="text-[11px] tracking-[0.24em] uppercase text-[#6B6B6B] mb-2">
                  Endereço
                </div>
                <p className="font-serif-display text-xl text-[#0A0A0A] leading-snug">
                  {SALON.address}
                  <br />
                  {SALON.city}
                </p>
              </div>
            </div>

            <div className="flex gap-5">
              <Phone
                size={22}
                strokeWidth={1}
                className="text-[#D4AF37] shrink-0 mt-1"
              />
              <div>
                <div className="text-[11px] tracking-[0.24em] uppercase text-[#6B6B6B] mb-2">
                  WhatsApp
                </div>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="contact-phone-link"
                  className="font-serif-display text-xl text-[#0A0A0A] hover:text-[#D4AF37] transition-colors gold-underline"
                >
                  {SALON.phone}
                </a>
              </div>
            </div>

            <div className="flex gap-5">
              <Clock
                size={22}
                strokeWidth={1}
                className="text-[#D4AF37] shrink-0 mt-1"
              />
              <div>
                <div className="text-[11px] tracking-[0.24em] uppercase text-[#6B6B6B] mb-2">
                  Funcionamento
                </div>
                <p className="font-serif-display text-xl text-[#0A0A0A] leading-snug">
                  {SALON.hours}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <a
              href={waLink()}
              target="_blank"
              rel="noreferrer"
              data-testid="contact-whatsapp-btn"
              className="inline-flex items-center px-8 py-4 bg-[#0A0A0A] text-white hover:bg-[#D4AF37] transition-colors duration-500 text-xs tracking-[0.24em] uppercase"
            >
              Falar no WhatsApp
            </a>
            <div className="flex gap-4">
              <a
                href={SALON.instagramUrl}
                target="_blank"
                rel="noreferrer"
                data-testid="contact-instagram"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#D9C7B3] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors duration-500"
                aria-label="Instagram"
              >
                <Instagram size={16} strokeWidth={1.5} />
              </a>
              <a
                href={SALON.facebookUrl}
                target="_blank"
                rel="noreferrer"
                data-testid="contact-facebook"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#D9C7B3] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors duration-500"
                aria-label="Facebook"
              >
                <Facebook size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease, delay: 0.15 }}
          className="lg:col-span-7"
        >
          <div
            className="map-luxe w-full h-[460px] lg:h-full min-h-[460px] border border-[#D9C7B3]"
            data-testid="google-map-embed"
          >
            <iframe
              title="Localização Stúdio Alan Nicolau"
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0, display: "block" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
