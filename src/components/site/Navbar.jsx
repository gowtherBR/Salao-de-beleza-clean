import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SALON, waLink } from "../../data/salon";

const LINKS = [
  { label: "Início", href: "#hero" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-white/85 border-b border-[#EAD9C9]/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <a
          href="#hero"
          data-testid="navbar-logo"
          className="flex flex-col leading-none"
        >
          <span className="font-serif-display text-[22px] tracking-tight text-[#0A0A0A]">
            Stúdio Alan Nicolau
          </span>
          <span className="text-[10px] tracking-[0.32em] uppercase text-[#D4AF37] mt-0.5">
            hairstyle · makeup
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-10">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className="gold-underline text-sm tracking-wide text-[#0A0A0A] hover:text-[#D4AF37] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={waLink()}
            target="_blank"
            rel="noreferrer"
            data-testid="navbar-whatsapp-cta"
            className="hidden md:inline-flex items-center px-6 py-3 text-xs tracking-[0.2em] uppercase bg-[#0A0A0A] text-white hover:bg-[#D4AF37] transition-colors duration-500"
          >
            Agendar
          </a>
          <button
            onClick={() => setOpen(!open)}
            data-testid="navbar-menu-toggle"
            aria-label="Menu"
            className="lg:hidden w-10 h-10 inline-flex items-center justify-center text-[#0A0A0A]"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          data-testid="mobile-menu"
          className="lg:hidden bg-white border-t border-[#EAD9C9] px-6 py-6 space-y-5"
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-base text-[#0A0A0A]"
            >
              {l.label}
            </a>
          ))}
          <a
            href={waLink()}
            target="_blank"
            rel="noreferrer"
            className="block text-center px-6 py-3 text-xs tracking-[0.2em] uppercase bg-[#0A0A0A] text-white mt-4"
          >
            Agendar no WhatsApp
          </a>
          <p className="text-xs text-[#6B6B6B] pt-2">{SALON.phone}</p>
        </div>
      )}
    </header>
  );
}
