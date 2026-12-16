// =====================================================
// KONFIGURASI UTAMA (EDIT DI SINI)
// File ini tempat edit paling gampang untuk:
// - Jam buka, WhatsApp, rekening, DP
// - Harga & isi paket (Manual/Matic)
// - Paket lainnya (private/antar jemput/malam/SIM)
// - Jam latihan pilihan
// Setelah edit: commit + push (Netlify akan auto deploy).
// =====================================================

export type Transmission = 'Manual' | 'Matic';
export type PackageTier = 'Dasar (6x)' | 'Reguler (10x)' | 'Mahir (14x)' | 'Custom';

export const SITE_CONFIG = {
  brandName: 'LancarStir Cikokol',

  // Jam buka (tampil di website)
  openingHours: 'Senin – Minggu, 08.00 – 18.00',
  openingHoursShort: 'Senin – Minggu · 08.00 – 18.00',

  // WhatsApp admin
  whatsappNumber: '6281298432865', // format internasional (62...)
  whatsappDisplay: '0812-9843-2865',

  // DP booking
  dpAmount: 200000,

  // Biaya pendaftaran per paket
  registrationFee: 20000,

  // Rekening transfer (ganti dengan data asli)
  bank: {
    name: 'BCA',
    accountNumber: '1234567890',
    accountName: 'LancarStir Cikokol',
  },

  // Harga paket default (dipakai untuk kalkulasi cepat di form booking)
  prices: {
    Manual: {
      'Dasar (6x)': 700000,
      'Reguler (10x)': 1100000,
      'Mahir (14x)': 1300000,
    },
    Matic: {
      'Dasar (6x)': 800000,
      'Reguler (10x)': 1200000,
      'Mahir (14x)': 1400000,
    },
  } as Record<Transmission, Record<Exclude<PackageTier, 'Custom'>, number>>,
};

// =========================
// PAKET MANUAL
// =========================
export const MANUAL_PACKAGES = {
  weekday: {
    title: 'Paket Belajar Reguler (Senin–Jumat)',
    packages: [
      { name: 'Paket A', sessions: '12x 1 Jam', price: 1300000, simPrice: 2080000, items: ['8x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'] },
      { name: 'Paket B', sessions: '10x 1 Jam', price: 1100000, simPrice: 1880000, items: ['6x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'] },
      { name: 'Paket C', sessions: '8x 1 Jam',  price: 950000,  simPrice: 1730000, items: ['4x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'] },
      { name: 'Paket D', sessions: '6x 1 Jam',  price: 700000,  simPrice: 1500000, items: ['4x Praktek Jalan Raya', '1x Praktek Tanjakan', '1x Praktek Parkir', 'Disesuaikan dengan siswa'] },
    ],
  },
  weekend: {
    title: 'Paket Sabtu–Minggu',
    packages: [
      { name: 'Paket A', sessions: '12x 1 Jam', price: 1350000, simPrice: 2130000, items: ['8x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'] },
      { name: 'Paket B', sessions: '10x 1 Jam', price: 1150000, simPrice: 1930000, items: ['3x Praktek Jalan Raya', '1x Praktek Tanjakan', '1x Praktek Parkir', 'Disesuaikan dengan siswa'] },
      { name: 'Paket C', sessions: '8x 1 Jam',  price: 1000000, simPrice: 1780000, items: ['4x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'] },
      { name: 'Paket D', sessions: '6x 1 Jam',  price: 750000,  simPrice: 1550000, items: ['4x Praktek Jalan Raya', '1x Praktek Tanjakan', '1x Praktek Parkir', 'Disesuaikan dengan siswa'] },
    ],
  },
};

// =========================
// PAKET MATIC
// =========================
export const MATIC_PACKAGES = {
  weekday: {
    title: 'Paket Belajar Reguler (Senin–Jumat)',
    packages: [
      { name: 'Paket A', sessions: '12x 1 Jam', price: 1400000, simPrice: 2200000, items: ['8x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'] },
      { name: 'Paket B', sessions: '10x 1 Jam', price: 1200000, simPrice: 2000000, items: ['3x Praktek Jalan Raya', '1x Praktek Tanjakan', '1x Praktek Parkir', 'Disesuaikan dengan siswa'] },
      { name: 'Paket C', sessions: '8x 1 Jam',  price: 1000000, simPrice: 1800000, items: ['4x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'] },
      { name: 'Paket D', sessions: '6x 1 Jam',  price: 800000,  simPrice: 1600000, items: ['4x Praktek Jalan Raya', '1x Praktek Tanjakan', '1x Praktek Parkir', 'Disesuaikan dengan siswa'] },
    ],
  },
  weekend: {
    title: 'Paket Sabtu–Minggu',
    packages: [
      { name: 'Paket A', sessions: '12x 1 Jam', price: 1450000, simPrice: 2250000, items: ['8x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'] },
      { name: 'Paket B', sessions: '10x 1 Jam', price: 1250000, simPrice: 2050000, items: ['3x Praktek Jalan Raya', '1x Praktek Tanjakan', '1x Praktek Parkir', 'Disesuaikan dengan siswa'] },
      { name: 'Paket C', sessions: '8x 1 Jam',  price: 1050000, simPrice: 1850000, items: ['4x Praktek Jalan Raya', '2x Praktek Tanjakan', '2x Praktek Parkir', 'Disesuaikan dengan siswa'] },
      { name: 'Paket D', sessions: '6x 1 Jam',  price: 850000,  simPrice: 1650000, items: ['4x Praktek Jalan Raya', '1x Praktek Tanjakan', '1x Praktek Parkir', 'Disesuaikan dengan siswa'] },
    ],
  },
};

// =========================
// PAKET LAINNYA
// =========================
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

export const PACKAGE_NOTE = 'Setiap paket dikenakan biaya pendaftaran Rp 20.000. Siswa diwajibkan untuk memberikan tips kepada instruktur minimal Rp 20.000 per 1 jam belajar.';

// =========================
// JAM LATIHAN (pilihan di form)
// =========================
export const TIME_SLOTS = [
  { id: 'Pagi (08:00)', label: 'Pagi · 08:00', note: 'Mulai pagi' },
  { id: 'Siang (11:00)', label: 'Siang · 11:00', note: 'Siang hari' },
  { id: 'Sore (14:30)', label: 'Sore · 14:30', note: 'Sore hari' },
  { id: 'Sore Akhir (16:30)', label: 'Sore · 16:30', note: 'Sesi sore akhir' },
  { id: 'Custom', label: 'Pilih Jam Sendiri', note: 'Tentukan jam sesuai kebutuhan' },
] as const;

export const ADMIN_WHATSAPP_NUMBER = SITE_CONFIG.whatsappNumber;
export const ADMIN_WHATSAPP_DISPLAY = SITE_CONFIG.whatsappDisplay;
export const ADMIN_WHATSAPP_URL = `https://wa.me/${ADMIN_WHATSAPP_NUMBER}`;
export const DP_AMOUNT = SITE_CONFIG.dpAmount;
