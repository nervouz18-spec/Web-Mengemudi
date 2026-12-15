import { useState, type KeyboardEvent } from 'react';
import { formatRp, MATIC_GROUPS, EXTRA_PACKAGES, PACKAGE_NOTE, type PackageDetail } from '../data/packages';

type Tab = 'weekday' | 'weekend' | 'extra';

const TABS: { id: Tab; label: string }[] = [
  { id: 'weekday', label: 'Matic Senin–Jumat' },
  { id: 'weekend', label: 'Matic Sabtu–Minggu' },
  { id: 'extra', label: 'Paket Lainnya' },
];

interface PricingSectionProps {
  onSelectPackage: (transmission: 'Manual' | 'Matic', tier: 'Dasar (6x)' | 'Reguler (10x)' | 'Mahir (14x)' | 'Custom') => void;
}

function PackageCard({ pkg, onSelect }: { pkg: PackageDetail; onSelect: () => void }) {
  return (
    <article className="h-full flex flex-col justify-between gap-4 p-5 rounded-md bg-surface border border-outline-variant">
      <div className="flex flex-col gap-3">
        <header className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-headline text-lg font-semibold text-on-surface">{pkg.name}</h3>
            <p className="text-[13px] text-on-surface-variant">{pkg.sessions}</p>
          </div>
          <span className="font-headline text-lg font-semibold text-primary tabular-nums whitespace-nowrap">{formatRp(pkg.price)}</span>
        </header>
        <ul className="flex flex-col gap-1.5 text-[14px] text-on-surface-variant">
          {pkg.items.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="text-primary shrink-0" aria-hidden="true">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {pkg.simPrice && (
          <p className="text-[13px] text-on-surface">
            <span className="font-medium">+ SIM A:</span> <span className="font-semibold tabular-nums">{formatRp(pkg.simPrice)}</span>
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={onSelect}
        className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-primary text-on-primary text-sm font-semibold hover:opacity-90 transition-opacity duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Pilih Paket
      </button>
    </article>
  );
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const [activeTab, setActiveTab] = useState<Tab>('weekday');

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveTab(TABS[(index + 1) % TABS.length].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveTab(TABS[(index - 1 + TABS.length) % TABS.length].id);
    }
  };

  const group = activeTab === 'weekday' ? MATIC_GROUPS[0] : activeTab === 'weekend' ? MATIC_GROUPS[1] : null;

  const mapToTier = (name: string) => {
    if (name.includes('A')) return 'Mahir (14x)' as const;
    if (name.includes('B')) return 'Reguler (10x)' as const;
    if (name.includes('C')) return 'Reguler (10x)' as const;
    return 'Dasar (6x)' as const;
  };

  return (
    <section id="paket" className="border-t border-outline-variant bg-surface-lowest py-16 md:py-20 scroll-mt-20">
      <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.2] tracking-tight font-semibold text-on-surface text-balance">
            Paket &amp; harga kursus
          </h2>
          <p className="text-[15px] leading-[22px] text-on-surface-variant text-pretty">
            Pilih paket sesuai kebutuhan. Materi bisa disesuaikan dengan kemampuan siswa. Tersedia paket Senin–Jumat dan Sabtu–Minggu.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div role="tablist" aria-label="Kategori paket kursus" className="flex items-center gap-2 border-b border-outline-variant overflow-x-auto">
            {TABS.map((tab, index) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`whitespace-nowrap shrink-0 px-4 py-2.5 border-b-2 text-sm font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isSelected ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {(activeTab === 'weekday' || activeTab === 'weekend') && group && (
            <div role="tabpanel" id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`} className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <p className="text-sm font-medium text-on-surface">{group.title}</p>
                <p className="text-[13px] text-on-surface-variant">Mobil Matic • 1 jam per pertemuan</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
                {group.packages.map((pkg) => (
                  <PackageCard key={pkg.name} pkg={pkg} onSelect={() => onSelectPackage('Matic', mapToTier(pkg.name))} />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'extra' && (
            <div role="tabpanel" id="panel-extra" aria-labelledby="tab-extra" className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EXTRA_PACKAGES.map((item) => (
                <article key={item.label} className="p-5 rounded-md bg-surface border border-outline-variant flex flex-col gap-2">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-headline text-lg font-semibold text-on-surface">{item.label}</h3>
                    <span className="font-headline text-base font-semibold text-primary tabular-nums whitespace-nowrap">{item.value}</span>
                  </div>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">{item.note}</p>
                </article>
              ))}
              <article className="p-5 rounded-md bg-primary-container border border-primary/10 flex flex-col gap-2 md:col-span-2">
                <h3 className="font-headline text-base font-semibold text-on-primary-container">Catatan</h3>
                <p className="text-[14px] leading-[22px] text-on-primary-container">{PACKAGE_NOTE}</p>
              </article>
            </div>
          )}
        </div>

        <p className="text-[12px] text-on-surface-variant">
          *Rincian sesi (jalan raya/tanjakan/parkir) dapat disesuaikan dengan kemampuan siswa. Harga dapat berubah, konfirmasi via WhatsApp.
        </p>
      </div>
    </section>
  );
}
