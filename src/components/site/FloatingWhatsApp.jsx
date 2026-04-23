import { MessageCircle } from "lucide-react";
import { waLink } from "../../data/salon";

export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noreferrer"
      data-testid="floating-whatsapp"
      aria-label="Agendar no WhatsApp"
      className="wa-pulse fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white inline-flex items-center justify-center shadow-[0_10px_30px_-8px_rgba(37,211,102,0.55)] hover:scale-105 transition-transform"
    >
      <MessageCircle size={24} strokeWidth={1.8} fill="white" />
    </a>
  );
}
