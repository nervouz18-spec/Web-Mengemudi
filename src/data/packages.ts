import { SITE_CONFIG, type Transmission, type PackageTier } from '../config/site';

export type { Transmission, PackageTier };
export type TimeSlotId =
  | 'Pagi (08:00)'
  | 'Siang (11:00)'
  | 'Sore (14:30)'
  | 'Sore Akhir (16:30)'
  | 'Custom';

export type RegistrationMethod = 'form' | 'online' | 'wa';

export interface PackageDetail {
  name: string;
  sessions: string;
  price: number;
  simPrice?: number;
  items: string[];
  note?: string;
}

export interface PackageGroup {
  title: string;
  subtitle?: string;
  packages: PackageDetail[];
}

export const MATIC_GROUPS: PackageGroup[] = [
  {
    title: 'Paket Belajar Reguler (Senin–Jumat)',
    packages: [
      {
        name: 'Paket A',
        sessions: '12x 1 Jam',
        price: 1400000,
        simPrice: 2200000,
        items: ['8x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
      {
        name: 'Paket B',
        sessions: '10x 1 Jam',
        price: 1200000,
        simPrice: 2000000,
        items: ['3x Praktek Jalan Raya', '1x Praktek Tanjakan', '1x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
      {
        name: 'Paket C',
        sessions: '8x 1 Jam',
        price: 1000000,
        simPrice: 1800000,
        items: ['4x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
      {
        name: 'Paket D',
        sessions: '6x 1 Jam',
        price: 800000,
        simPrice: 1600000,
        items: ['4x Praktek Jalan Raya', '1x Praktek Tanjakan', '1x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
    ],
  },
  {
    title: 'Paket Sabtu–Minggu',
    packages: [
      {
        name: 'Paket A',
        sessions: '12x 1 Jam',
        price: 1450000,
        simPrice: 2250000,
        items: ['8x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
      {
        name: 'Paket B',
        sessions: '10x 1 Jam',
        price: 1250000,
        simPrice: 2050000,
        items: ['3x Praktek Jalan Raya', '1x Praktek Tanjakan', '1x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
      {
        name: 'Paket C',
        sessions: '8x 1 Jam',
        price: 1050000,
        simPrice: 1850000,
        items: ['4x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
      {
        name: 'Paket D',
        sessions: '6x 1 Jam',
        price: 850000,
        simPrice: 1650000,
        items: ['4x Praktek Jalan Raya', '1x Praktek Tanjakan', '1x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
    ],
  },
];

export const MANUAL_GROUPS: PackageGroup[] = [
  {
    title: 'Paket Belajar Reguler (Senin–Jumat)',
    packages: [
      {
        name: 'Paket A',
        sessions: '12x 1 Jam',
        price: 1300000,
        simPrice: 2080000,
        items: ['8x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
      {
        name: 'Paket B',
        sessions: '10x 1 Jam',
        price: 1100000,
        simPrice: 1880000,
        items: ['6x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
      {
        name: 'Paket C',
        sessions: '8x 1 Jam',
        price: 950000,
        simPrice: 1730000,
        items: ['4x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
      {
        name: 'Paket D',
        sessions: '6x 1 Jam',
        price: 700000,
        simPrice: 1500000,
        items: ['4x Praktek Jalan Raya', '1x Praktek Tanjakan', '1x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
    ],
  },
  {
    title: 'Paket Sabtu–Minggu',
    packages: [
      {
        name: 'Paket A',
        sessions: '12x 1 Jam',
        price: 1350000,
        simPrice: 2130000,
        items: ['8x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
      {
        name: 'Paket B',
        sessions: '10x 1 Jam',
        price: 1150000,
        simPrice: 1930000,
        items: ['3x Praktek Jalan Raya', '1x Praktek Tanjakan', '1x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
      {
        name: 'Paket C',
        sessions: '8x 1 Jam',
        price: 1000000,
        simPrice: 1780000,
        items: ['4x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
      {
        name: 'Paket D',
        sessions: '6x 1 Jam',
        price: 750000,
        simPrice: 1550000,
        items: ['4x Praktek Jalan Raya', '1x Praktek Tanjakan', '1x Praktek Parkir', 'Disesuaikan dengan siswa'],
      },
    ],
  },
];

export const EXTRA_PACKAGES_MATIC = [
  { label: 'Kursus Private (Matic)', value: 'Rp 170.000 / 1 Jam Belajar', note: 'Materi dan waktu disesuaikan dengan siswa' },
  { label: 'Kursus Antar Jemput (Matic)', value: 'Rp 1.450.000', note: 'Belajar 5x 2 jam/pertemuan untuk belajar antar jemput' },
  { label: 'Kursus Paket Malam Hari (Matic)', value: 'Rp 1.300.000', note: '5x 2 jam/pertemuan' },
];

export const EXTRA_PACKAGES_MANUAL = [
  { label: 'Kursus Private (Manual)', value: 'Rp 150.000 / 1 Jam Belajar', note: 'Materi dan waktu disesuaikan dengan siswa' },
  { label: 'Kursus Antar Jemput (Manual)', value: 'Rp 1.300.000', note: 'Belajar 5x 2 jam/pertemuan untuk belajar antar jemput' },
  { label: 'Kursus Paket Malam Hari (Manual)', value: 'Rp 1.200.000', note: '5x 2 jam/pertemuan' },
];

export const EXTRA_PACKAGES_COMMON = [
  { label: 'Pembuatan SIM A/C', value: 'Rp 850.000', note: 'KTP Tangerang' },
];

// Backward compat
export const EXTRA_PACKAGES = [...EXTRA_PACKAGES_MATIC, ...EXTRA_PACKAGES_COMMON];

export const PACKAGE_NOTE = 'Setiap paket dikenakan biaya pendaftaran Rp 20.000. Siswa diwajibkan untuk memberikan tips kepada instruktur minimal Rp 20.000 per 1 jam belajar.';

// Keep old exports used by other components (booking) working
export const PACKAGE_PRICES = SITE_CONFIG.prices;
export type ScheduleType = 'Reguler (Senin–Jumat)' | 'Sabtu–Minggu';

export const SCHEDULE_OPTIONS: ScheduleType[] = ['Reguler (Senin–Jumat)', 'Sabtu–Minggu'];

export type PackageCode = 'A' | 'B' | 'C' | 'D' | 'Custom';

export const PACKAGE_CODE_OPTIONS: { code: PackageCode; label: string }[] = [
  { code: 'A', label: 'Paket A (12x)' },
  { code: 'B', label: 'Paket B (10x)' },
  { code: 'C', label: 'Paket C (8x)' },
  { code: 'D', label: 'Paket D (6x)' },
  { code: 'Custom', label: 'Custom' },
];

export function getPackageDetail(transmission: Transmission, schedule: ScheduleType, code: Exclude<PackageCode, 'Custom'>): PackageDetail | undefined {
  const groups = transmission === 'Matic' ? MATIC_GROUPS : MANUAL_GROUPS;
  const group = schedule === 'Reguler (Senin–Jumat)' ? groups[0] : groups[1];
  const name = `Paket ${code}`;
  return group.packages.find((p) => p.name === name);
}

// Backward compat
export const TIER_OPTIONS: { tier: PackageTier; shortLabel: string }[] = [
  { tier: 'Dasar (6x)', shortLabel: 'Paket A' },
  { tier: 'Reguler (10x)', shortLabel: 'Paket B' },
  { tier: 'Mahir (14x)', shortLabel: 'Paket C/D' },
  { tier: 'Custom', shortLabel: 'Custom' },
];

export interface TimeSlotOption {
  id: TimeSlotId;
  label: string;
  note: string;
}

export const TIME_SLOTS: TimeSlotOption[] = [
  { id: 'Pagi (08:00)', label: 'Pagi · 08:00', note: 'Mulai pagi' },
  { id: 'Siang (11:00)', label: 'Siang · 11:00', note: 'Siang hari' },
  { id: 'Sore (14:30)', label: 'Sore · 14:30', note: 'Sore hari' },
  { id: 'Sore Akhir (16:30)', label: 'Sore · 16:30', note: 'Sesi sore akhir' },
  { id: 'Custom', label: 'Pilih Jam Sendiri', note: 'Tentukan jam sesuai kebutuhan' },
];

export const DP_AMOUNT = SITE_CONFIG.dpAmount;
export const ADMIN_WHATSAPP_NUMBER = SITE_CONFIG.whatsappNumber;
export const ADMIN_WHATSAPP_DISPLAY = SITE_CONFIG.whatsappDisplay;
export const ADMIN_WHATSAPP_URL = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;

export function formatRp(amount: number): string {
  return 'Rp ' + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
