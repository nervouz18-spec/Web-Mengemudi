import { useState, type KeyboardEvent } from 'react';
import {
  formatRp,
  TRANSMISSION_CATALOGS,
  type PackageTier,
  type Transmission,
} from '../data/packages';

type PriceTab = 'perbandingan' | 'manual' | 'matic';

interface PricingSectionProps {
  onSelectPackage: (transmission: Transmission, tier: PackageTier) => void;
}

const TABS: { id: PriceTab; label: string }[] = [
  { id: 'perbandingan', label: 'Perbandingan' },
  { id: 'manual', label: 'Manual' },
  { id: 'matic', label: 'Matic' },
];

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const [activeTab, setActiveTab] = useState<PriceTab>('perbandingan');

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = TABS[(index + 1) % TABS.length];
      setActiveTab(next.id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = TABS[(index - 1 + TABS.length) % TABS.length];
      setActiveTab(prev.id);
    }
  };

  const manualCatalog = TRANSMISSION_CATALOGS.find((c) => c.transmission === 'Manual')!;
  const maticCatalog = TRANSMISSION_CATALOGS.find((c) => c.transmission === 'Matic')!;

  return (
    <section
      id="paket"
      className="border-t border-outline-variant bg-surface-lowest py-16 md:py-20 scroll-mt-20"
    >
      <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-xl">
            <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.2] tracking-tight font-semibold text-on-surface text-balance">
              Paket &amp; perbandingan harga
            </h2>
            <p className="text-[15px] leading-[22px] text-on-surface-variant text-pretty">
              Semua paket sudah termasuk bensin, mobil latihan ber-AC, dan antar-jemput area Cikokol.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div
            role="tablist"
            aria-label="Kategori paket kursus"
            className="flex items-center gap-2 border-b border-outline-variant overflow-x-auto"
          >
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
                    isSelected
                      ? 'border-primary text-primary'
                      : 'border-transparent text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab === 'perbandingan' && (
            <div
              role="tabpanel"
              id="panel-perbandingan"
              aria-labelledby="tab-perbandingan"
              className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
            >
              {TRANSMISSION_CATALOGS.map((catalog) => (
                <article
                  key={catalog.transmission}
                  className={`h-full flex flex-col justify-between gap-6 p-6 rounded-md bg-surface border ${
                    catalog.isPopular ? 'border-primary' : 'border-outline-variant'
                  }`}
                >
                  <div className="flex flex-col gap-4">
                    <header className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
                      <div className="flex flex-col gap-1">
                        <h3 className="font-headline text-xl font-semibold text-on-surface">
                          {catalog.heading}
                        </h3>
                        <p className="text-[13px] text-on-surface-variant">{catalog.fleet}</p>
                      </div>
                      <span
                        className={`shrink-0 text-xs font-semibold tracking-wide ${
                          catalog.isPopular
                            ? 'text-primary'
                            : 'text-on-surface-variant'
                        }`}
                      >
                        {catalog.kicker}
                      </span>
                    </header>

                    <ul className="flex flex-col text-[15px] text-on-surface">
                      {catalog.packages.map((pkg) => (
                        <li
                          key={pkg.tier}
                          className="border-b border-outline-variant last:border-b-0"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              onSelectPackage(catalog.transmission, pkg.tier)
                            }
                            className="w-full flex items-center justify-between gap-4 py-2.5 text-left hover:text-primary transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
                          >
                            <span>
                              Paket {pkg.tier.replace(' (', ' (').replace('x)', 'x 60 menit)')}
                            </span>
                            <span className="font-headline text-base font-semibold tabular-nums whitespace-nowrap shrink-0">
                              {formatRp(pkg.price)}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>

                    <p className="text-[13px] leading-[18px] text-on-surface-variant">
                      {catalog.summary}
                    </p>
                  </div>

                  <footer className="pt-2 flex items-center justify-between gap-4">
                    <span className="text-[13px] text-on-surface-variant tabular-nums">
                      Mulai {formatRp(catalog.startingPrice)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectPackage(catalog.transmission, catalog.defaultTier)
                      }
                      className={`inline-flex items-center justify-center px-4 py-2 rounded-md text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                        catalog.isPopular
                          ? 'bg-primary text-on-primary hover:opacity-90'
                          : 'bg-surface-lowest border border-outline-variant text-on-surface hover:border-primary'
                      }`}
                    >
                      Pilih {catalog.transmission}
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'manual' && (
            <div
              role="tabpanel"
              id="panel-manual"
              aria-labelledby="tab-manual"
              className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
            >
              {manualCatalog.packages.map((pkg) => (
                <article
                  key={pkg.tier}
                  className={`h-full flex flex-col justify-between gap-6 p-6 rounded-md bg-surface border ${
                    pkg.featured ? 'border-primary' : 'border-outline-variant'
                  }`}
                >
                  <div className="flex flex-col gap-3">
                    <header className="flex flex-col gap-1">
                      <h3 className="font-headline text-xl font-semibold text-on-surface">
                        {pkg.titlePrefix}
                      </h3>
                      <p className="text-[13px] text-on-surface-variant">
                        {pkg.sessionsLabel}
                      </p>
                    </header>
                    <p className="text-[15px] leading-[22px] text-on-surface-variant">
                      {pkg.description}
                    </p>
                  </div>

                  <footer className="pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
                    <span className="font-headline text-xl font-semibold text-on-surface tabular-nums whitespace-nowrap">
                      {formatRp(pkg.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectPackage('Manual', pkg.tier)}
                      className="px-4 py-2 rounded-md bg-primary text-on-primary text-sm font-semibold hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      Pilih
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'matic' && (
            <div
              role="tabpanel"
              id="panel-matic"
              aria-labelledby="tab-matic"
              className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
            >
              {maticCatalog.packages.map((pkg) => (
                <article
                  key={pkg.tier}
                  className={`h-full flex flex-col justify-between gap-6 p-6 rounded-md bg-surface border ${
                    pkg.featured ? 'border-primary' : 'border-outline-variant'
                  }`}
                >
                  <div className="flex flex-col gap-3">
                    <header className="flex flex-col gap-1">
                      <h3 className="font-headline text-xl font-semibold text-on-surface">
                        {pkg.titlePrefix}
                      </h3>
                      <p className="text-[13px] text-on-surface-variant">
                        {pkg.sessionsLabel}
                      </p>
                    </header>
                    <p className="text-[15px] leading-[22px] text-on-surface-variant">
                      {pkg.description}
                    </p>
                  </div>

                  <footer className="pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
                    <span className="font-headline text-xl font-semibold text-on-surface tabular-nums whitespace-nowrap">
                      {formatRp(pkg.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectPackage('Matic', pkg.tier)}
                      className="px-4 py-2 rounded-md bg-primary text-on-primary text-sm font-semibold hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      Pilih
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
