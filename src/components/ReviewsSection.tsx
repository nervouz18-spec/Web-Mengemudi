import { Star, Quote } from 'lucide-react';

type Review = {
  name: string;
  meta: string;
  time: string;
  rating: number;
  text: string;
  tag?: string;
};

const REVIEWS: Review[] = [
  {
    name: 'Anitta Mitta',
    meta: '2 ulasan',
    time: '2 bulan lalu',
    rating: 5,
    text: 'Pelayanan dan pelatih-pelatihnya baik. Jadwal belajar bisa menyesuaikan waktu kita, pembuatan SIM juga cepat. Ada yang harus diperbaiki: lokasi buat belajar parkir terlalu jauh, mudah-mudahan ke depannya ada lokasi parkir yang lebih dekat. Terima kasih.',
  },
  {
    name: 'Rizki Jefri Saputra',
    meta: '2 ulasan',
    time: '2 minggu lalu',
    rating: 5,
    tag: 'Harga terjangkau',
    text: 'Overall pelayanan oke, yang ngajarin pun oke sampai selesai bikin SIM. Yang paling saya suka fleksibelnya waktu. Mantap.',
  },
  {
    name: 'Yuda Wijaya',
    meta: '2 ulasan',
    time: '3 minggu lalu',
    rating: 5,
    text: 'Pelayanan cukup baik, cocok buat yang mau belajar nyetir mobil. Waktu fleksibel bagi karyawan, bisa dikondisikan. Mantap.',
  },
  {
    name: 'Harun Alamsyah',
    meta: '5 ulasan',
    time: '1 bulan lalu',
    rating: 5,
    tag: 'Harga terjangkau',
    text: 'Mantap luar biasa. Jangan ragu untuk belajar di sini. Dari yang benar-benar belum bisa akan dibantu sampai bisa dalam waktu singkat oleh trainer berpengalaman. Terima kasih sudah dibantu.',
  },
  {
    name: 'Feranica Kairupan',
    meta: '14 ulasan',
    time: '2 bulan lalu',
    rating: 5,
    text: 'Cocok buat orang yang mau belajar nyetir. Pengajarnya baik, informatif, dan sabar saat ngajarin di jalanan maupun parkiran. Admin/pemilik juga fleksibel kalau mau atur jadwal. Mantap.',
  },
  {
    name: 'Novi',
    meta: '1 ulasan',
    time: '3 bulan lalu',
    rating: 5,
    text: 'Sangat senang belajar nyetir di sini. Instrukturnya ramah, sabar, baik, dan tidak bikin tegang. Diajarin dari nol sampai bisa dan lancar bawa mobil sendiri. Rekomendasi banget, bintang 5.',
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`Rating ${rating} dari 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-outline-variant'}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function initial(name: string) {
  return name.trim().charAt(0).toUpperCase();
}

export function ReviewsSection() {
  return (
    <section id="ulasan" className="border-t border-outline-variant bg-surface py-16 md:py-20 scroll-mt-20">
      <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-primary uppercase">Ulasan Google</p>
            <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.2] tracking-tight font-semibold text-on-surface text-balance">
              Dipercaya banyak siswa pemula
            </h2>
            <p className="text-[15px] leading-[22px] text-on-surface-variant text-pretty">
              Pengalaman nyata dari siswa yang belajar dan latihan sampai lancar.
            </p>
          </div>
          <a
            href="https://www.google.com/search?q=Kursus+Stir+Mobil+Sriwijaya+tangerang+ulasan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Lihat di Google
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {REVIEWS.map((review) => (
            <article
              key={review.name}
              className="p-5 rounded-md bg-surface-lowest border border-outline-variant flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container inline-flex items-center justify-center text-sm font-semibold shrink-0">
                    {initial(review.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-on-surface truncate">{review.name}</p>
                    <p className="text-[12px] text-on-surface-variant">{review.meta} · {review.time}</p>
                  </div>
                </div>
                <Quote className="w-4 h-4 text-outline-variant shrink-0" aria-hidden="true" />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Stars rating={review.rating} />
                {review.tag && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-tertiary-container text-on-tertiary-container text-[11px] font-medium">
                    {review.tag}
                  </span>
                )}
              </div>

              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                “{review.text}”
              </p>
            </article>
          ))}
        </div>

        <p className="text-[12px] text-on-surface-variant">
          *Sebagian ulasan diringkas untuk kejelasan tampilan. Sumber: ulasan Google.
        </p>
      </div>
    </section>
  );
}
