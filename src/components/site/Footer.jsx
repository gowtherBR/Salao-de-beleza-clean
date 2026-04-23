import { Instagram, Facebook } from "lucide-react";
import { SALON, waLink } from "../../data/salon";

const LINKS = [
  { label: "Início", href: "#hero" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contato", href: "#contato" },
];

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-[#0A0A0A] text-white pt-20 pb-8"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="md:col-span-5">
            <div className="font-serif-display text-3xl leading-tight">
              {SALON.name}
            </div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-[#D4AF37] mt-2">
              hairstyle · makeup
            </div>
            <p className="mt-6 text-white/60 font-light max-w-sm leading-relaxed">
              Beleza, sofisticação e transformação em cada detalhe. Um espaço
              criado para elevar sua melhor versão.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-[11px] tracking-[0.24em] uppercase text-white/50 mb-5">
              Navegação
            </div>
            <ul className="space-y-3">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    data-testid={`footer-link-${l.label.toLowerCase()}`}
                    className="text-white/85 hover:text-[#D4AF37] transition-colors text-sm"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-[11px] tracking-[0.24em] uppercase text-white/50 mb-5">
              Estúdio
            </div>
            <p className="font-serif-display text-lg leading-snug mb-2">
              {SALON.address}
              <br />
              {SALON.city}
            </p>
            <a
              href={waLink()}
              target="_blank"
              rel="noreferrer"
              data-testid="footer-whatsapp"
              className="text-[#D4AF37] text-sm hover:text-white transition-colors"
            >
              {SALON.phone}
            </a>
            <div className="flex gap-3 mt-6">
              <a
                href={SALON.instagramUrl}
                target="_blank"
                rel="noreferrer"
                data-testid="footer-instagram"
                className="w-10 h-10 inline-flex items-center justify-center border border-white/20 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={15} strokeWidth={1.5} />
              </a>
              <a
                href={SALON.facebookUrl}
                target="_blank"
                rel="noreferrer"
                data-testid="footer-facebook"
                className="w-10 h-10 inline-flex items-center justify-center border border-white/20 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={15} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 text-[11px] tracking-[0.2em] uppercase text-white/40">
          <div>
            © {new Date().getFullYear()} Stúdio Alan Nicolau — Todos os
            direitos reservados
          </div>
          <div>Pouso Alegre · MG · Brasil</div>
        </div>
      </div>
    </footer>
  );
}
