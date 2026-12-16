import { useState } from 'react';
import { Car, Clock, MapPin, ShieldCheck, Users } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const HERO_IMAGE_PATH = '/src/assets/images/hero_car_minimal_1796482683592.jpg';

const TRUST_POINTS = [
  { icon: Users, label: 'Kelas privat 1 siswa 1 mobil' },
  { icon: ShieldCheck, label: 'Instruktur sabar & berpengalaman' },
  { icon: Clock, label: SITE_CONFIG.openingHours },
];

export function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="max-w-[1120px] mx-auto px-6 pt-12 pb-16 md:pt-20 md:pb-20">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-on-surface-variant tracking-wide">
          <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
          <span>Cikokol &amp; Tangerang Kota</span>
          <span aria-hidden="true">·</span>
          <span>Manual &amp; Matic</span>
        </p>

        <h1 className="font-headline text-[clamp(2rem,4vw,3rem)] leading-[1.15] tracking-tight font-bold text-on-surface text-balance">
          Belajar menyetir dengan tenang dan percaya diri
        </h1>

        <p className="text-[17px] leading-[26px] text-on-surface-variant max-w-xl text-pretty">
          Kursus mengemudi privat mobil manual dan matic di Cikokol. Jadwal fleksibel,
          instruktur sabar, dan biaya transparan tanpa tambahan tersembunyi.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="#booking"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-primary text-on-primary hover:opacity-90 active:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-opacity duration-150 text-sm font-semibold whitespace-nowrap shrink-0"
          >
            Booking Jadwal Sekarang
          </a>

          <a
            href="#paket"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-surface-lowest text-on-surface border border-outline-variant hover:bg-surface-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary transition-colors duration-150 text-sm font-semibold whitespace-nowrap shrink-0"
          >
            Bandingkan Paket
          </a>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {TRUST_POINTS.map(({ icon: Icon, label }) => (
            <div key={label} className="inline-flex items-center gap-2 text-[13px] text-on-surface-variant">
              <Icon className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 md:mt-16 max-w-4xl mx-auto">
        {imageFailed ? (
          <div className="w-full h-64 md:h-[420px] rounded-md border border-outline-variant bg-surface-low flex flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="w-12 h-12 rounded-md bg-surface-lowest border border-outline-variant inline-flex items-center justify-center text-primary">
              <Car className="w-6 h-6" aria-hidden="true" />
            </span>
            <p className="font-headline text-base font-semibold text-on-surface">
              Armada Latihan LancarStir Cikokol
            </p>
            <p className="text-sm text-on-surface-variant max-w-md">
              Toyota Avanza (Manual) &amp; Honda Brio (Matic) ber-AC, terawat, dan dilengkapi pedal ganda instruktur.
            </p>
          </div>
        ) : (
          <img
            src={HERO_IMAGE_PATH}
            alt="Mobil latihan LancarStir Cikokol terparkir rapi di jalan yang tenang"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="w-full h-64 md:h-[420px] object-cover rounded-md border border-outline-variant bg-surface-low"
          />
        )}
      </div>
    </section>
  );
}
