import { MessageCircle } from 'lucide-react';
import { ADMIN_WHATSAPP_NUMBER } from '../data/packages';

export function FloatingWhatsApp() {
  const message = 'Halo Admin LancarStir Cikokol, saya ingin tanya info kursus mobil.';
  const href = `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp Admin LancarStir"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] text-white shadow-lg shadow-black/15 hover:opacity-95 hover:scale-[1.02] active:scale-[0.99] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="text-sm font-semibold whitespace-nowrap">Chat WhatsApp</span>
    </a>
  );
}
