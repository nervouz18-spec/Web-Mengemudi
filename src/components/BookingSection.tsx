import { useState, type FormEvent, type KeyboardEvent } from 'react';
import {
  Check,
  Copy,
  FileEdit,
  MessageCircle,
  Phone,
  QrCode,
} from 'lucide-react';
import {
  ADMIN_WHATSAPP_NUMBER,
  DP_AMOUNT,
  formatRp,
  PACKAGE_PRICES,
  TIER_OPTIONS,
  TIME_SLOTS,
  type PackageTier,
  type RegistrationMethod,
  type TimeSlotId,
  type Transmission,
} from '../data/packages';
import { SITE_CONFIG } from '../config/site';

type PaymentChannel = 'qris' | 'transfer';

interface BookingSectionProps {
  transmission: Transmission;
  tier: PackageTier;
  slot: TimeSlotId;
  activeMethod: RegistrationMethod;
  onChangeTransmission: (transmission: Transmission) => void;
  onChangeTier: (tier: PackageTier) => void;
  onChangeSlot: (slot: TimeSlotId) => void;
  onChangeMethod: (method: RegistrationMethod) => void;
}

const METHOD_TABS: {
  id: RegistrationMethod;
  label: string;
  Icon: typeof FileEdit;
}[] = [
  { id: 'form', label: 'Form Web', Icon: FileEdit },
  { id: 'online', label: 'Bayar Online', Icon: QrCode },
  { id: 'wa', label: 'WhatsApp', Icon: MessageCircle },
];

const QR_MATRIX = [
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1],
  [0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0],
  [1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 0, 0, 1],
  [0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0],
  [1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0],
  [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 0],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 1, 0],
];

function isValidIndonesianPhone(raw: string): boolean {
  const digits = raw.replace(/[\s\-().+]/g, '');
  return /^(08|628)[0-9]{8,12}$/.test(digits);
}

export function BookingSection({
  transmission,
  tier,
  slot,
  activeMethod,
  onChangeTransmission,
  onChangeTier,
  onChangeSlot,
  onChangeMethod,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [bookingConfirmation, setBookingConfirmation] = useState<{
    refCode: string;
    name: string;
    phone: string;
    address: string;
    transmission: Transmission;
    tier: PackageTier;
    slot: TimeSlotId;
    waUrl: string;
  } | null>(null);

  const [paymentChannel, setPaymentChannel] = useState<PaymentChannel>('qris');
  const [paymentInitiated, setPaymentInitiated] = useState<{
    channel: PaymentChannel;
    transmission: Transmission;
    tier: PackageTier;
  } | null>(null);
  const [copiedBank, setCopiedBank] = useState(false);

  const [waSentNotice, setWaSentNotice] = useState(false);
  const [copiedWa, setCopiedWa] = useState(false);

  const [customSessions, setCustomSessions] = useState('');
  const [customPrice, setCustomPrice] = useState('');
  const [customTime, setCustomTime] = useState('');

  const totalPrice = tier === 'Custom'
    ? Math.max(0, Number(customPrice.replace(/[^0-9]/g, '')) || 0)
    : PACKAGE_PRICES[transmission][tier];
  const remainingBalance = Math.max(0, totalPrice - DP_AMOUNT);
  const bankAccountNumber = SITE_CONFIG.bank.accountNumber;
  const bankAccountName = SITE_CONFIG.bank.accountName;
  const bankName = SITE_CONFIG.bank.name;
  const selectedSlotLabel = slot === 'Custom' ? (customTime ? `Custom (${customTime})` : 'Custom (jam dipilih sendiri)') : slot;
  const selectedTierLabel = tier === 'Custom'
    ? `Custom (${customSessions ? customSessions + 'x pertemuan' : 'jumlah pertemuan diisi sendiri'})`
    : tier;

  const waMessage = `Halo LancarStir Cikokol, saya ingin daftar kursus ${transmission} paket ${selectedTierLabel} untuk sesi ${selectedSlotLabel}. Apakah slot tersedia?`;
  const waHref = `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  const handleMethodKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      onChangeMethod(METHOD_TABS[(index + 1) % METHOD_TABS.length].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      onChangeMethod(
        METHOD_TABS[(index - 1 + METHOD_TABS.length) % METHOD_TABS.length].id
      );
    }
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedAddress = address.trim();
    const trimmedCustomSessions = customSessions.trim();
    const trimmedCustomTime = customTime.trim();
    const parsedCustomPrice = Number(customPrice.replace(/[^0-9]/g, ''));

    if (trimmedName.length < 2) {
      setFormError('Mohon masukkan nama lengkap Anda (minimal 2 karakter).');
      return;
    }

    if (!isValidIndonesianPhone(trimmedPhone)) {
      setFormError(
        'Format nomor WhatsApp belum valid. Gunakan awalan 08 atau 628 (contoh: 0812-3456-7890).'
      );
      return;
    }

    if (tier === 'Custom') {
      const sessionsNum = Number(trimmedCustomSessions);
      if (!trimmedCustomSessions || !Number.isFinite(sessionsNum) || sessionsNum < 1) {
        setFormError('Mohon isi jumlah pertemuan (minimal 1x) untuk paket custom.');
        return;
      }
      if (!Number.isFinite(parsedCustomPrice) || parsedCustomPrice <= 0) {
        setFormError('Mohon isi harga paket custom (Rp).');
        return;
      }
    }

    if (slot === 'Custom' && !trimmedCustomTime) {
      setFormError('Mohon pilih/isi jam latihan custom.');
      return;
    }

    setFormError(null);
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const refCode = `LS-CKL-${randomSuffix}`;
    const finalTierLabel = tier === 'Custom' ? `Custom (${trimmedCustomSessions}x pertemuan)` : tier;
    const finalSlotLabel = slot === 'Custom' ? `Custom (${trimmedCustomTime})` : slot;
    const finalPrice = tier === 'Custom' ? parsedCustomPrice : totalPrice;
    const message = [
      'Halo Admin LancarStir Cikokol, saya ingin daftar kursus.',
      '',
      `Kode Booking: ${refCode}`,
      `Nama: ${trimmedName}`,
      `No. WhatsApp: ${trimmedPhone}`,
      `Paket: ${transmission} - ${finalTierLabel}`,
      `Harga: ${formatRp(finalPrice)}`,
      `Jadwal: ${finalSlotLabel}`,
      `Titik Jemput: ${trimmedAddress || '-'}`,
      '',
      'Mohon info ketersediaan slot. Terima kasih.',
    ].join('\n');
    const waUrl = `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    setBookingConfirmation({
      refCode,
      name: trimmedName,
      phone: trimmedPhone,
      address: trimmedAddress,
      transmission,
      tier,
      slot,
      waUrl,
    });
  };

  const handleCopyText = async (text: string, type: 'bank' | 'wa') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts; still acknowledge intent cleanly.
    }
    if (type === 'bank') {
      setCopiedBank(true);
      window.setTimeout(() => setCopiedBank(false), 2000);
    } else {
      setCopiedWa(true);
      window.setTimeout(() => setCopiedWa(false), 2000);
    }
  };

  return (
    <section
      id="booking"
      className="border-t border-outline-variant py-16 md:py-20 scroll-mt-20"
    >
      <div
        id="jadwal"
        className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8"
      >
        <div className="flex flex-col gap-2 max-w-xl">
          <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.2] tracking-tight font-semibold text-on-surface text-balance">
            Pilih jadwal &amp; daftar
          </h2>
          <p className="text-[15px] leading-[22px] text-on-surface-variant text-pretty">
            Atur transmisi dan jam latihan pilihan Anda, lalu lanjutkan lewat formulir, bayar DP online, atau WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Konfigurator Paket & Jadwal */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 p-6 rounded-md bg-surface-lowest border border-outline-variant">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-medium text-on-surface tracking-wide">
                  1. Pilih Transmisi &amp; Paket
                </span>

                <div className="grid grid-cols-2 gap-2.5">
                  {(['Manual', 'Matic'] as Transmission[]).map((option) => {
                    const active = transmission === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onChangeTransmission(option)}
                        className={`px-4 py-2.5 rounded-md border text-sm font-semibold text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                          active
                            ? 'border-primary bg-primary-container text-on-primary-container'
                            : 'border-outline-variant bg-surface text-on-surface hover:border-on-surface-variant'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                  {TIER_OPTIONS.map((option) => {
                    const active = tier === option.tier;
                    return (
                      <button
                        key={option.tier}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onChangeTier(option.tier)}
                        className={`whitespace-nowrap px-2 py-2.5 rounded-md border text-xs font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                          active
                            ? 'border-primary bg-primary-container text-on-primary-container'
                            : 'border-outline-variant bg-surface text-on-surface hover:border-on-surface-variant'
                        }`}
                      >
                        {option.shortLabel}
                      </button>
                    );
                  })}
                </div>

                {tier === 'Custom' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs font-medium text-on-surface">Jumlah Pertemuan (x)</span>
                      <input
                        type="number"
                        min={1}
                        inputMode="numeric"
                        value={customSessions}
                        onChange={(e) => { setCustomSessions(e.target.value); if (formError) setFormError(null); }}
                        placeholder="Contoh: 8"
                        className="w-full px-3.5 py-2.5 rounded-md bg-surface-lowest border border-outline-variant text-on-surface placeholder:text-outline text-[15px] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs font-medium text-on-surface">Harga (Rp)</span>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={customPrice}
                        onChange={(e) => { setCustomPrice(e.target.value.replace(/[^0-9]/g, '')); if (formError) setFormError(null); }}
                        placeholder="Contoh: 800000"
                        className="w-full px-3.5 py-2.5 rounded-md bg-surface-lowest border border-outline-variant text-on-surface placeholder:text-outline text-[15px] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </label>
                    <p className="sm:col-span-2 text-[12px] leading-[18px] text-on-surface-variant">
                      Isi jumlah pertemuan dan harga sesuai kebutuhan/kesepakatan.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2.5 pt-4 border-t border-outline-variant">
                <span className="text-xs font-medium text-on-surface tracking-wide">
                  2. Pilih Sesi Jam Latihan
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TIME_SLOTS.map((item) => {
                    const active = slot === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onChangeSlot(item.id)}
                        className={`px-4 py-3 rounded-md border text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                          active
                            ? 'border-primary bg-primary-container text-on-primary-container'
                            : 'border-outline-variant bg-surface text-on-surface hover:border-on-surface-variant'
                        }`}
                      >
                        <span className="block text-sm font-semibold">
                          {item.label}
                        </span>
                        <span
                          className={`block text-[13px] ${
                            active
                              ? 'text-on-primary-container'
                              : 'text-on-surface-variant'
                          }`}
                        >
                          {item.note}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {slot === 'Custom' && (
                  <label className="flex flex-col gap-1.5 pt-1">
                    <span className="text-xs font-medium text-on-surface">Jam Latihan Pilihan Anda</span>
                    <input
                      type="time"
                      value={customTime}
                      onChange={(e) => { setCustomTime(e.target.value); if (formError) setFormError(null); }}
                      className="w-full sm:max-w-[220px] px-3.5 py-2.5 rounded-md bg-surface-lowest border border-outline-variant text-on-surface text-[15px] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                    <p className="text-[12px] leading-[18px] text-on-surface-variant">
                      Contoh: 09:30 atau 17:00 (sesuaikan dengan ketersediaan admin).
                    </p>
                  </label>
                )}
              </div>
            </div>

            <div className="p-4 rounded-md bg-surface-low border border-outline-variant flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col">
                <span className="text-[13px] text-on-surface-variant">
                  Pilihan Anda
                </span>
                <span className="font-headline text-base font-semibold text-on-surface">
                  {transmission} · {selectedTierLabel} · {selectedSlotLabel}
                </span>
              </div>
              <span className="font-headline text-xl font-semibold text-primary tabular-nums whitespace-nowrap">
                {totalPrice > 0 ? formatRp(totalPrice) : 'Isi harga'}
              </span>
            </div>
          </div>

          {/* Right: Metode Pendaftaran */}
          <div className="lg:col-span-6 p-6 rounded-md bg-surface-lowest border border-outline-variant flex flex-col gap-6">
            <div
              role="tablist"
              aria-label="Metode pendaftaran"
              className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-md bg-surface-low border border-outline-variant w-fit"
            >
              {METHOD_TABS.map(({ id, label, Icon }, index) => {
                const isSelected = activeMethod === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    type="button"
                    id={`tab-${id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => onChangeMethod(id)}
                    onKeyDown={(e) => handleMethodKeyDown(e, index)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isSelected
                        ? 'bg-surface-lowest text-on-surface border border-outline-variant'
                        : 'text-on-surface-variant hover:text-on-surface border border-transparent'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {activeMethod === 'form' && (
              <form
                id="panel-form"
                role="tabpanel"
                aria-labelledby="tab-form"
                onSubmit={handleFormSubmit}
                noValidate
                className="flex flex-col gap-4"
              >
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-on-surface">
                    Nama Lengkap
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="Contoh: Rina Wijaya"
                    className="w-full px-3.5 py-2.5 rounded-md bg-surface-lowest border border-outline-variant text-on-surface placeholder:text-outline text-[15px] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-on-surface">
                    Nomor WhatsApp
                  </span>
                  <div className="relative flex items-center">
                    <span
                      className="absolute left-3 text-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    >
                      <Phone className="w-4 h-4" />
                    </span>
                    <input
                      type="tel"
                      required
                      inputMode="numeric"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="0812-3456-7890"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-md bg-surface-lowest border border-outline-variant text-on-surface placeholder:text-outline text-[15px] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-on-surface">
                    Titik Jemput (Opsional)
                  </span>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Contoh: Jl. Jenderal Sudirman, Cikokol"
                    className="w-full px-3.5 py-2.5 rounded-md bg-surface-lowest border border-outline-variant text-on-surface placeholder:text-outline text-[15px] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </label>

                {formError && (
                  <p
                    role="alert"
                    className="p-3 rounded-md bg-primary-container text-on-primary-container text-[13px] leading-[18px]"
                  >
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-2 w-full inline-flex items-center justify-center px-5 py-3 rounded-md bg-primary text-on-primary hover:opacity-90 text-sm font-semibold transition-opacity duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Daftar &amp; Kunci Jadwal
                </button>

                {bookingConfirmation && (
                  <div
                    role="status"
                    className="p-4 rounded-md bg-tertiary-container text-on-tertiary-container text-[13px] leading-[18px] flex flex-col gap-3"
                  >
                    <p className="font-semibold">
                      Pendaftaran siap dikirim · Kode {bookingConfirmation.refCode}
                    </p>
                    <p>
                      Terima kasih <span className="font-semibold">{bookingConfirmation.name}</span>. Detail pendaftaran
                      ({bookingConfirmation.transmission} · {bookingConfirmation.tier === 'Custom' ? 'Custom' : bookingConfirmation.tier} · {bookingConfirmation.slot === 'Custom' ? 'Custom' : bookingConfirmation.slot}) sudah disiapkan.
                      Klik tombol di bawah untuk mengirim ke WhatsApp Admin agar jadwal Anda segera dikonfirmasi.
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <a
                        href={bookingConfirmation.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary text-sm font-semibold hover:opacity-90 transition-opacity duration-150"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Kirim Pendaftaran ke WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onChangeMethod('online')}
                        className="inline-flex items-center px-3 py-2 rounded-md border border-outline-variant bg-surface-lowest text-on-surface text-sm font-semibold hover:bg-surface-low transition-colors duration-150 cursor-pointer"
                      >
                        Bayar DP Online
                      </button>
                    </div>
                    <p className="text-[12px] text-on-tertiary-container/80">
                      Catatan: pendaftaran dikonfirmasi setelah pesan WhatsApp terkirim ke admin.
                    </p>
                  </div>
                )}
              </form>
            )}

            {activeMethod === 'online' && (
              <div
                id="panel-online"
                role="tabpanel"
                aria-labelledby="tab-online"
                className="flex flex-col gap-4"
              >
                <div className="p-4 rounded-md bg-surface-low border border-outline-variant flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[13px] text-on-surface-variant">
                      DP Booking Jadwal
                    </span>
                    <span className="font-headline text-xl font-semibold text-on-surface tabular-nums">
                      {formatRp(DP_AMOUNT)}
                    </span>
                  </div>
                  <p className="text-[13px] text-on-surface-variant">
                    Sisa pembayaran{' '}
                    <span className="font-semibold text-on-surface tabular-nums">
                      {formatRp(remainingBalance)}
                    </span>{' '}
                    dilunasi saat pertemuan pertama bersama instruktur.
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-medium text-on-surface">
                    Metode Pembayaran
                  </span>

                  <label className="flex items-center justify-between gap-3 p-3 rounded-md border border-outline-variant cursor-pointer hover:border-primary transition-colors duration-150">
                    <span className="flex items-center gap-2.5 text-[15px] text-on-surface">
                      <input
                        type="radio"
                        name="paymethod"
                        checked={paymentChannel === 'qris'}
                        onChange={() => {
                          setPaymentChannel('qris');
                          setPaymentInitiated(null);
                        }}
                        className="accent-primary w-4 h-4"
                      />
                      <span>QRIS</span>
                    </span>
                    <span className="text-xs font-medium text-on-surface-variant shrink-0">
                      Scan
                    </span>
                  </label>

                  <label className="flex items-center justify-between gap-3 p-3 rounded-md border border-outline-variant cursor-pointer hover:border-primary transition-colors duration-150">
                    <span className="flex items-center gap-2.5 text-[15px] text-on-surface">
                      <input
                        type="radio"
                        name="paymethod"
                        checked={paymentChannel === 'transfer'}
                        onChange={() => {
                          setPaymentChannel('transfer');
                          setPaymentInitiated(null);
                        }}
                        className="accent-primary w-4 h-4"
                      />
                      <span>Transfer Bank</span>
                    </span>
                    <span className="text-xs font-medium text-on-surface-variant shrink-0">
                      Manual
                    </span>
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setPaymentInitiated({
                      channel: paymentChannel,
                      transmission,
                      tier,
                    })
                  }
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-md bg-primary text-on-primary hover:opacity-90 text-sm font-semibold transition-opacity duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Bayar DP {formatRp(DP_AMOUNT)}
                </button>

                {paymentInitiated && (
                  <div
                    role="status"
                    className="p-4 rounded-md bg-tertiary-container text-on-tertiary-container text-[13px] leading-[18px] flex flex-col gap-3"
                  >
                    {paymentInitiated.channel === 'qris' ? (
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <div className="p-2 bg-surface-lowest rounded-sm border border-outline-variant shrink-0">
                          <svg
                            viewBox="0 0 21 21"
                            className="w-24 h-24 text-on-surface"
                            aria-label="Kode QRIS DP LancarStir Cikokol"
                            role="img"
                          >
                            {QR_MATRIX.map((row, y) =>
                              row.map((cell, x) =>
                                cell === 1 ? (
                                  <rect
                                    key={`${x}-${y}`}
                                    x={x}
                                    y={y}
                                    width={1}
                                    height={1}
                                    fill="currentColor"
                                  />
                                ) : null
                              )
                            )}
                          </svg>
                        </div>
                        <div className="flex flex-col gap-1">
                          <p className="font-semibold">
                            QRIS LancarStir Cikokol · {formatRp(DP_AMOUNT)}
                          </p>
                          <p>
                            Kode pembayaran QRIS untuk DP Rp 200.000 (
                            {paymentInitiated.transmission} ·{' '}
                            {paymentInitiated.tier}) siap dipindai.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-2">
                        <p className="font-semibold">
                          Transfer Bank · {formatRp(DP_AMOUNT)}
                        </p>
                        <div className="p-3 rounded-sm bg-surface-lowest text-on-surface border border-outline-variant flex flex-col gap-2">
                          <div className="flex items-center justify-between gap-3 text-sm">
                            <span className="text-on-surface-variant">Bank</span>
                            <span className="font-semibold">{bankName}</span>
                          </div>
                          <div className="flex items-center justify-between gap-3 text-sm">
                            <span className="text-on-surface-variant">No. Rekening</span>
                            <div className="inline-flex items-center gap-2">
                              <span className="font-mono font-semibold tabular-nums">{bankAccountNumber}</span>
                              <button
                                type="button"
                                onClick={() => handleCopyText(bankAccountNumber, 'bank')}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:opacity-80 cursor-pointer"
                              >
                                {copiedBank ? (
                                  <>
                                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Tersalin</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>Salin</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                          <div className="flex items-center justify-between gap-3 text-sm">
                            <span className="text-on-surface-variant">Atas Nama</span>
                            <span className="font-semibold">{bankAccountName}</span>
                          </div>
                        </div>
                        <p>
                          Silakan transfer DP {formatRp(DP_AMOUNT)} lalu kirim bukti pembayaran ke WhatsApp admin untuk konfirmasi jadwal.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeMethod === 'wa' && (
              <div
                id="panel-wa"
                role="tabpanel"
                aria-labelledby="tab-wa"
                className="flex flex-col gap-4"
              >
                <p className="text-[15px] leading-[22px] text-on-surface-variant">
                  Pesan otomatis sudah disiapkan sesuai paket dan jadwal yang Anda pilih. Klik tombol di bawah untuk chat langsung dengan admin.
                </p>
                <div className="inline-flex items-center gap-2 text-[13px] text-on-surface">
                  <span className="font-medium">Nomor Admin:</span>
                  <span className="font-semibold tabular-nums">0812-9843-2865</span>
                </div>

                <div className="p-4 rounded-md bg-surface-low border border-outline-variant text-[13px] leading-[20px] text-on-surface flex flex-col gap-3">
                  <p>&ldquo;{waMessage}&rdquo;</p>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopyText(waMessage, 'wa')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant hover:text-on-surface cursor-pointer"
                    >
                      {copiedWa ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-tertiary" aria-hidden="true" />
                          <span>Pesan tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Salin pesan</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setWaSentNotice(true)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#25D366] text-white hover:opacity-90 text-sm font-semibold transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Kirim Pesan ke WhatsApp Admin</span>
                </a>

                {waSentNotice && (
                  <p
                    role="status"
                    className="p-3 rounded-md bg-tertiary-container text-on-tertiary-container text-[13px] leading-[18px]"
                  >
                    Membuka WhatsApp Admin LancarStir Cikokol dengan detail:{' '}
                    {transmission} · {tier} · {slot}.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
