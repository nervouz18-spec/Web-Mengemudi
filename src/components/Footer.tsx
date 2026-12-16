import { MapPin, MessageCircle, Clock } from 'lucide-react';
import { ADMIN_WHATSAPP_DISPLAY, ADMIN_WHATSAPP_URL } from '../data/packages';
import { SITE_CONFIG } from '../config/site';

export function Footer() {
  return (
    <footer
      id="lokasi"
      className="border-t border-outline-variant bg-surface-lowest pt-10 pb-24 md:pb-10 scroll-mt-20"
    >
      <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-headline text-lg font-semibold text-on-surface">
              LancarStir Cikokol
            </span>
            <p className="text-[14px] leading-[22px] text-on-surface-variant max-w-sm">
              Kursus mengemudi privat manual &amp; matic area Cikokol, Tangerang. Belajar dengan tenang, jadwal fleksibel, harga jelas.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-sm font-semibold text-on-surface">Kontak</span>
            <a
              href={ADMIN_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[14px] text-on-surface-variant hover:text-on-surface transition-colors duration-150"
            >
              <MessageCircle className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>WhatsApp: <span className="font-medium text-on-surface tabular-nums">{ADMIN_WHATSAPP_DISPLAY}</span></span>
            </a>
            <div className="inline-flex items-start gap-2 text-[14px] text-on-surface-variant">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Jl. Jenderal Sudirman No. 18, Cikokol, Kota Tangerang
                {' · '}
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Jl.+Jenderal+Sudirman+No.+18+Cikokol+Kota+Tangerang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-medium hover:underline underline-offset-4"
                >
                  Lihat Maps
                </a>
              </span>
            </div>
            <div className="inline-flex items-center gap-2 text-[14px] text-on-surface-variant">
              <Clock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.openingHoursShort}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-sm font-semibold text-on-surface">Menu</span>
            <nav className="flex flex-col gap-2 text-[14px] text-on-surface-variant" aria-label="Footer navigation">
              <a href="#paket" className="hover:text-on-surface transition-colors duration-150">Paket &amp; Harga</a>
              <a href="#ulasan" className="hover:text-on-surface transition-colors duration-150">Ulasan</a>
              <a href="#booking" className="hover:text-on-surface transition-colors duration-150">Booking Jadwal</a>
              <a href={ADMIN_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-on-surface transition-colors duration-150">Chat WhatsApp</a>
            </nav>
          </div>
        </div>

        <div className="pt-5 border-t border-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span className="text-[13px] text-on-surface-variant">
            © 2026 LancarStir Cikokol. Semua hak dilindungi.
          </span>
          <span className="text-[13px] text-on-surface-variant">
            Kursus mobil manual &amp; matic Tangerang
          </span>
        </div>
      </div>
    </footer>
  );
}
