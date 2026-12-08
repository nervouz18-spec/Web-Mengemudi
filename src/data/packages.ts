import { SITE_CONFIG, type Transmission, type PackageTier } from '../config/site';

export type { Transmission, PackageTier };
export type TimeSlotId =
  | 'Pagi (08:00)'
  | 'Siang (11:00)'
  | 'Sore (14:30)'
  | 'Sore Akhir (16:30)'
  | 'Custom';

export type RegistrationMethod = 'form' | 'online' | 'wa';

export interface PackageOption {
  tier: PackageTier;
  shortLabel: string;
  titlePrefix: string;
  sessionsLabel: string;
  price: number;
  description: string;
  featured?: boolean;
}

export interface TransmissionCatalog {
  transmission: Transmission;
  heading: string;
  fleet: string;
  kicker: string;
  isPopular?: boolean;
  summary: string;
  startingPrice: number;
  defaultTier: PackageTier;
  packages: PackageOption[];
}

export const PACKAGE_PRICES = SITE_CONFIG.prices;

export const TRANSMISSION_CATALOGS: TransmissionCatalog[] = [
  {
    transmission: 'Manual',
    heading: 'Mobil Manual',
    fleet: 'Toyota Avanza / Xenia',
    kicker: 'Kopling',
    isPopular: false,
    summary:
      'Cocok untuk pemula yang ingin menguasai kontrol kopling, setengah kopling di tanjakan, dan parkir di ruang sempit.',
    startingPrice: 650000,
    defaultTier: 'Reguler (10x)',
    packages: [
      {
        tier: 'Dasar (6x)',
        shortLabel: 'Dasar 6x',
        titlePrefix: 'Dasar Manual',
        sessionsLabel: '6x Pertemuan · 60 Menit',
        price: 650000,
        description:
          'Pengenalan pedal kopling, oper gigi halus, dan berkendara di jalan lingkungan.',
      },
      {
        tier: 'Reguler (10x)',
        shortLabel: 'Reguler 10x',
        titlePrefix: 'Reguler Manual',
        sessionsLabel: '10x Pertemuan · 60 Menit',
        price: 950000,
        description:
          'Jalan raya Cikokol, setengah kopling di tanjakan, dan parkir mundur & paralel.',
        featured: true,
      },
      {
        tier: 'Mahir (14x)',
        shortLabel: 'Mahir 14x',
        titlePrefix: 'Mahir Manual',
        sessionsLabel: '14x Pertemuan · 60 Menit',
        price: 1250000,
        description:
          'Rute padat Tangerang, simulasi tol, serta persiapan praktik ujian SIM A.',
      },
    ],
  },
  {
    transmission: 'Matic',
    heading: 'Mobil Matic',
    fleet: 'Honda Brio / Yaris',
    kicker: 'Populer',
    isPopular: true,
    summary:
      'Lebih cepat lancar di kemacetan Tangerang. Fokus pada teknik pengereman halus, putar balik, dan parkir mal.',
    startingPrice: 750000,
    defaultTier: 'Reguler (10x)',
    packages: [
      {
        tier: 'Dasar (6x)',
        shortLabel: 'Dasar 6x',
        titlePrefix: 'Dasar Matic',
        sessionsLabel: '6x Pertemuan · 60 Menit',
        price: 750000,
        description:
          'Kontrol gas dan rem halus, posisi tuas transmisi, serta manuver dasar.',
      },
      {
        tier: 'Reguler (10x)',
        shortLabel: 'Reguler 10x',
        titlePrefix: 'Reguler Matic',
        sessionsLabel: '10x Pertemuan · 60 Menit',
        price: 1050000,
        description:
          'Berkendara di Jalan MH Thamrin & Sudirman Cikokol, plus parkir mal.',
        featured: true,
      },
      {
        tier: 'Mahir (14x)',
        shortLabel: 'Mahir 14x',
        titlePrefix: 'Mahir Matic',
        sessionsLabel: '14x Pertemuan · 60 Menit',
        price: 1350000,
        description:
          'Lalu lintas padat, tanjakan ramp parkir, dan persiapan ujian SIM A.',
      },
    ],
  },
];

export const TIER_OPTIONS: { tier: PackageTier; shortLabel: string }[] = [
  { tier: 'Dasar (6x)', shortLabel: 'Dasar 6x' },
  { tier: 'Reguler (10x)', shortLabel: 'Reguler 10x' },
  { tier: 'Mahir (14x)', shortLabel: 'Mahir 14x' },
  { tier: 'Custom', shortLabel: 'Custom' },
];

export interface TimeSlotOption {
  id: TimeSlotId;
  label: string;
  note: string;
}

export const TIME_SLOTS: TimeSlotOption[] = [
  { id: 'Pagi (08:00)', label: 'Pagi · 08:00', note: 'Jalan lengang' },
  { id: 'Siang (11:00)', label: 'Siang · 11:00', note: 'Tersedia 5 slot' },
  { id: 'Sore (14:30)', label: 'Sore · 14:30', note: 'Tersedia 3 slot' },
  { id: 'Sore Akhir (16:30)', label: 'Sore · 16:30', note: 'Setelah jam kerja' },
  { id: 'Custom', label: 'Pilih Jam Sendiri', note: 'Tentukan jam sesuai kebutuhan' },
];

export const DP_AMOUNT = SITE_CONFIG.dpAmount;
export const ADMIN_WHATSAPP_NUMBER = SITE_CONFIG.whatsappNumber;
export const ADMIN_WHATSAPP_DISPLAY = SITE_CONFIG.whatsappDisplay;
export const ADMIN_WHATSAPP_URL = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;

export function formatRp(amount: number): string {
  return 'Rp ' + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
