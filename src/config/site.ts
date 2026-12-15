// =====================================================
// KONFIGURASI UTAMA (EDIT DI SINI)
// Ubah nomor WA, harga paket, DP, dan rekening bank di file ini.
// Setelah edit: jalankan build/deploy ulang.
// =====================================================

export type Transmission = 'Manual' | 'Matic';
export type PackageTier = 'Dasar (6x)' | 'Reguler (10x)' | 'Mahir (14x)' | 'Custom';

export const SITE_CONFIG = {
  whatsappNumber: '6281298432865', // format internasional (62...)
  whatsappDisplay: '0812-9843-2865',

  dpAmount: 200000,

  bank: {
    name: 'BCA',
    accountNumber: '1234567890', // GANTI dengan nomor rekening asli
    accountName: 'LancarStir Cikokol', // GANTI dengan nama pemilik rekening
  },

  // Harga paket default (dipakai untuk kalkulasi cepat di form booking)
  // Untuk detail paket lengkap, lihat section Paket & Harga di website.
  prices: {
    Manual: {
      'Dasar (6x)': 800000,
      'Reguler (10x)': 1200000,
      'Mahir (14x)': 1400000,
    },
    Matic: {
      'Dasar (6x)': 800000,   // Paket D (6x) Senin-Jumat
      'Reguler (10x)': 1200000, // Paket B (10x) Senin-Jumat
      'Mahir (14x)': 1400000,  // Paket A (12x) Senin-Jumat
    },
  } as Record<Transmission, Record<Exclude<PackageTier, 'Custom'>, number>>,
};

export const ADMIN_WHATSAPP_NUMBER = SITE_CONFIG.whatsappNumber;
export const ADMIN_WHATSAPP_DISPLAY = SITE_CONFIG.whatsappDisplay;
export const ADMIN_WHATSAPP_URL = `https://wa.me/${ADMIN_WHATSAPP_NUMBER}`;
export const DP_AMOUNT = SITE_CONFIG.dpAmount;
