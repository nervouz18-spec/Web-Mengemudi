import { CarFront, CalendarCheck, MapPinned, Wallet } from 'lucide-react';

const BENEFITS = [
  {
    icon: CarFront,
    title: 'Mobil nyaman & aman',
    description: 'Latihan pakai Avanza (manual) atau Brio (matic) ber-AC, terawat, dan dilengkapi pedal ganda instruktur.',
  },
  {
    icon: CalendarCheck,
    title: 'Jadwal fleksibel',
    description: 'Pilih sesi pagi sampai sore. Admin bantu atur jadwal yang paling cocok dengan aktivitas Anda.',
  },
  {
    icon: MapPinned,
    title: 'Fokus area Cikokol',
    description: 'Belajar di rute sekitar Cikokol & Tangerang Kota, jadi lebih siap menghadapi kondisi jalan sehari-hari.',
  },
  {
    icon: Wallet,
    title: 'Harga transparan',
    description: 'Biaya sudah termasuk bensin dan pendampingan instruktur. Bisa mulai dengan DP booking Rp 200.000.',
  },
];

export function BenefitsSection() {
  return (
    <section className="border-t border-outline-variant bg-surface py-14 md:py-16">
      <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
        <div className="max-w-xl flex flex-col gap-2">
          <p className="text-xs font-semibold tracking-wide text-primary uppercase">Kenapa LancarStir</p>
          <h2 className="font-headline text-[26px] md:text-[32px] leading-[1.2] tracking-tight font-semibold text-on-surface text-balance">
            Belajar nyetir lebih nyaman, dari awal sampai lancar
          </h2>
          <p className="text-[15px] leading-[22px] text-on-surface-variant text-pretty">
            Kami fokus bikin pengalaman belajar yang jelas, aman, dan cocok untuk pemula maupun yang ingin tambah percaya diri.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BENEFITS.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="p-5 rounded-md bg-surface-lowest border border-outline-variant flex flex-col gap-3"
            >
              <span className="w-10 h-10 rounded-md bg-primary-container text-on-primary-container inline-flex items-center justify-center">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-headline text-base font-semibold text-on-surface">{title}</h3>
              <p className="text-[14px] leading-[21px] text-on-surface-variant">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
