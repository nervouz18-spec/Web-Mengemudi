import { Car, MessageCircle } from 'lucide-react';
import { ADMIN_WHATSAPP_URL } from '../data/packages';

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-[1120px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm whitespace-nowrap shrink-0"
        >
          <span className="w-8 h-8 rounded-md bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
            <Car className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="font-headline text-base font-semibold tracking-tight whitespace-nowrap shrink-0">
            LancarStir Cikokol
          </span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-on-surface-variant"
        >
          <a
            href="#paket"
            className="hover:text-on-surface hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Paket &amp; Harga
          </a>
          <a
            href="#ulasan"
            className="hover:text-on-surface hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Ulasan
          </a>
          <a
            href="#jadwal"
            className="hover:text-on-surface hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Jadwal
          </a>
          <a
            href="#booking"
            className="hover:text-on-surface hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Daftar
          </a>
          <a
            href="#lokasi"
            className="hover:text-on-surface hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Lokasi
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={ADMIN_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-surface-lowest text-on-surface border border-outline-variant hover:bg-surface-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary transition-colors duration-150 text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp</span>
            <span className="sm:hidden">Chat</span>
          </a>
        </div>
      </div>
    </header>
  );
}
