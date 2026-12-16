import {
  SITE_CONFIG,
  MATIC_PACKAGES,
  MANUAL_PACKAGES,
  EXTRA_PACKAGES_MATIC,
  EXTRA_PACKAGES_MANUAL,
  EXTRA_PACKAGES_COMMON,
  PACKAGE_NOTE,
  TIME_SLOTS as CONFIG_TIME_SLOTS,
  type Transmission,
  type PackageTier,
} from '../config/site';

export type { Transmission, PackageTier };
export type TimeSlotId = typeof CONFIG_TIME_SLOTS[number]['id'];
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

export const MATIC_GROUPS: PackageGroup[] = [MATIC_PACKAGES.weekday, MATIC_PACKAGES.weekend];
export const MANUAL_GROUPS: PackageGroup[] = [MANUAL_PACKAGES.weekday, MANUAL_PACKAGES.weekend];

export { EXTRA_PACKAGES_MATIC, EXTRA_PACKAGES_MANUAL, EXTRA_PACKAGES_COMMON, PACKAGE_NOTE };
export const EXTRA_PACKAGES = [...EXTRA_PACKAGES_MATIC, ...EXTRA_PACKAGES_COMMON];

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

export const PACKAGE_PRICES = SITE_CONFIG.prices;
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

export const TIME_SLOTS: TimeSlotOption[] = [...CONFIG_TIME_SLOTS];

export const DP_AMOUNT = SITE_CONFIG.dpAmount;
export const ADMIN_WHATSAPP_NUMBER = SITE_CONFIG.whatsappNumber;
export const ADMIN_WHATSAPP_DISPLAY = SITE_CONFIG.whatsappDisplay;
export const ADMIN_WHATSAPP_URL = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;

export function formatRp(amount: number): string {
  return 'Rp ' + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
