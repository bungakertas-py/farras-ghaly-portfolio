"use client";

import Image from "next/image";

type Activity = {
  id: string;
  tag: string;
  title: string;
  period: string;
  context: string;
  description: string;
  photos: { src: string; alt: string }[];
  /** Override the photo container aspect ratio. Defaults to "4/3" for
   * landscape activity photos; portrait images (e.g. Qibla) should set
   * "3/4" or similar to avoid heavy cropping. */
  mediaAspect?: string;
};

const ACTIVITIES: Activity[] = [
  {
    id: "gaw",
    tag: "Internship · 2024",
    title: "BMKG Stasiun Pemantau Atmosfer Global",
    period: "Bukit Kototabang, Sumatera Barat",
    context: "Kerja Praktik · ML Forecasting",
    description:
      "Membangun model machine learning untuk memprediksi konsentrasi PM2.5 selama 24 jam ke depan, dengan variabel meteorologi (suhu, kelembapan, tekanan, angin, radiasi) sebagai prediktor. Dataset training berasal dari rekaman long-term Stasiun GAW Bukit Kototabang.",
    photos: [
      { src: "/media/gaw-1.jpg", alt: "Tim kerja praktik di kantor Stasiun GAW Bukit Kototabang" },
      { src: "/media/gaw-2.jpg", alt: "Aktivitas observasi atmosfer global" },
      { src: "/media/gaw-3.jpg", alt: "Diskusi parameter atmosfer di lab" },
      { src: "/media/gaw-4.jpg", alt: "Kunjungan instrumen kalibrasi" },
    ],
  },
  {
    id: "oail",
    tag: "Public Engagement · 2024 — 2025",
    title: "Observatorium Astronomi ITERA Lampung",
    period: "OAIL · ITERA",
    context: "Asisten Edukasi & Outreach",
    description:
      "Bagian dari tim asisten OAIL untuk kegiatan edukasi publik, mulai dari sosialisasi astronomi dasar untuk siswa TK / SD sampai pendampingan pengamatan langit dengan teleskop. Membantu menjembatani konten ilmiah ke audiens umum.",
    photos: [
      { src: "/media/oail-1.jpg", alt: "Pendampingan pengamatan teleskop untuk siswa TK" },
      { src: "/media/oail-2.jpg", alt: "Sesi outreach OAIL ITERA" },
      { src: "/media/oail-3.jpg", alt: "Aktivitas edukasi astronomi" },
      { src: "/media/oail-4.jpg", alt: "Kunjungan publik ke Observatorium ITERA" },
    ],
  },
  {
    id: "pci1",
    tag: "Teaching Assistant · 2024/2025",
    title: "Pemodelan Cuaca dan Iklim 1",
    period: "Prodi Sains Atmosfer & Keplanetan, ITERA",
    context: "Asisten Praktikum",
    description:
      "Mendampingi praktikum semester genap untuk modul WRF: instalasi lingkungan Linux, kompilasi WPS/WRFV3/ARWpost, konfigurasi namelist, dan running model end-to-end. Modul tertulisnya dipakai sebagai materi resmi (lihat catalogue).",
    photos: [
      { src: "/media/pci1-1.jpg", alt: "Sesi praktikum running WRF di lab" },
      { src: "/media/pci1-2.jpg", alt: "Pendampingan konfigurasi domain WRF" },
      { src: "/media/pci1-3.jpg", alt: "Diskusi output model dengan mahasiswa" },
    ],
  },
  {
    id: "andatcu",
    tag: "Teaching Assistant · 2024/2025",
    title: "Analisis Data Cuaca dan Iklim",
    period: "Prodi Sains Atmosfer & Keplanetan, ITERA",
    context: "Asisten Praktikum",
    description:
      "Asisten praktikum analisis statistik dan time-series data cuaca/iklim. Workflow lab dari pengolahan data observasi sampai visualisasi spasial, termasuk pengenalan Python scientific stack dan QA data meteorologi.",
    photos: [
      { src: "/media/andatcu-1.jpg", alt: "Sesi pembelajaran statistik di lab komputer" },
      { src: "/media/andatcu-2.jpg", alt: "Demonstrasi pengolahan data cuaca" },
    ],
  },
  {
    id: "metrapan",
    tag: "Teaching Assistant",
    title: "Meteorologi Terapan",
    period: "Prodi Sains Atmosfer & Keplanetan, ITERA",
    context: "Asisten Praktikum",
    description:
      "Asisten praktikum lapangan dan komputasi meteorologi terapan: pengolahan data raster polutan (CO, NOx, SO2, PM10), pemodelan WRF-Chem skala kota, dan diskusi penggunaan output untuk dokumen lingkungan.",
    photos: [
      { src: "/media/metrapan-1.jpg", alt: "Penjelasan format raster polutan di whiteboard" },
      { src: "/media/metrapan-2.jpg", alt: "Sesi praktikum meteorologi terapan" },
    ],
  },
  {
    id: "lecturer-project",
    tag: "Project Assistantship · 2025",
    title: "Project Asisten Dosen",
    period: "Environmental Meteorology Project",
    context: "Asisten Project",
    description:
      "Membantu pelaksanaan project meteorologi lingkungan dengan fokus pada pemodelan pencemaran udara, sekaligus analisis kondisi meteorologi yang melingkupinya. Lingkup kerja mencakup pengolahan data input, simulasi dispersi, dan interpretasi hasil untuk kebutuhan studi.",
    photos: [
      { src: "/media/project-cesgs-1.jpg", alt: "Sesi kerja project asisten dosen" },
    ],
  },
  {
    id: "qibla",
    tag: "Brand & Documentation · 2024 — now",
    title: "QIBLA Sajadah Ramah Lingkungan",
    period: "Tim publikasi & dokumentasi",
    context: "Brand / Sosmed",
    description:
      "Mendukung tim QIBLA dari sisi publikasi dan dokumentasi: desain logo brand serta penyusunan layout konten Instagram sebagai jembatan ke audiens publik.",
    photos: [
      { src: "/media/qibla-1.jpg", alt: "Tim QIBLA Sajadah Ramah Lingkungan dengan produk" },
    ],
    mediaAspect: "3/4",
  },
];

/**
 * Documentation section — editorial photo essay of teaching, internship, and
 * research activities. Each activity is a card alternating photo/text on
 * desktop. Photos are the dominant element; copy stays tight.
 */
export default function Documentation() {
  return (
    <section
      id="documentation"
      className="relative bg-white px-[var(--spacing-margin)] py-[var(--spacing-unit-xxl)]"
    >
      {/* Section header */}
      <div className="mb-[var(--spacing-unit-xl)] flex items-baseline justify-between border-b border-[var(--color-outline)]/30 pb-[var(--spacing-unit-sm)]">
        <div className="flex items-baseline gap-[var(--spacing-unit-md)]">
          <span className="font-mono text-[12px] uppercase tracking-[0.25em] text-[var(--color-aqi-unhealthy)]">
            04 / DOCUMENTATION
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(40px,6vw,72px)] font-bold leading-none tracking-[-0.02em] text-[var(--color-primary)]">
            Field & Lab
          </h2>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-on-surface-variant)]">
          {ACTIVITIES.length} ACTIVITIES / {ACTIVITIES.reduce((a, x) => a + x.photos.length, 0)} FRAMES
        </span>
      </div>

      <div className="flex flex-col gap-[var(--spacing-unit-xxl)]">
        {ACTIVITIES.map((activity, i) => (
          <ActivityRow key={activity.id} activity={activity} reverse={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

function ActivityRow({
  activity,
  reverse,
}: {
  activity: Activity;
  reverse: boolean;
}) {
  const featured = activity.photos[0];
  const rest = activity.photos.slice(1);
  const hasPhotos = activity.photos.length > 0;
  const aspect = activity.mediaAspect ?? "4/3";

  return (
    <article
      className={`grid grid-cols-12 gap-[var(--spacing-unit-lg)] items-start ${
        reverse ? "md:[direction:rtl]" : ""
      }`}
    >
      {/* Photo block OR typography block when no media exists */}
      <div className={`col-span-12 md:col-span-7 [direction:ltr]`}>
        {hasPhotos ? (
          <>
            <div
              className="relative w-full overflow-hidden bg-[var(--color-surface-container-low)]"
              style={{ aspectRatio: aspect }}
            >
              <Image
                src={featured.src}
                alt={featured.alt}
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                quality={95}
                unoptimized
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
              />
            </div>
            {rest.length > 0 && (
              <div
                className="mt-[var(--spacing-unit-sm)] grid gap-[var(--spacing-unit-sm)]"
                style={{ gridTemplateColumns: `repeat(${rest.length}, minmax(0, 1fr))` }}
              >
                {rest.map((p) => (
                  <div
                    key={p.src}
                    className="relative aspect-[4/3] overflow-hidden bg-[var(--color-surface-container-low)]"
                  >
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 768px) 33vw, 18vw"
                      quality={95}
                      unoptimized
                      className="object-cover transition-transform duration-500 ease-out hover:scale-[1.04]"
                    />
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          /* Typography placeholder — used when an activity has no archival
             photos. Renders the activity title as a brand mark on a dark
             surface with orange accent rule, matching the portfolio palette. */
          <div className="relative flex aspect-[4/3] w-full flex-col items-start justify-between overflow-hidden bg-[var(--color-primary)] p-[var(--spacing-unit-xl)] text-white">
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--color-haze)]">
              {activity.context}
            </span>
            <h4 className="font-[family-name:var(--font-display)] text-[clamp(56px,8vw,96px)] font-extrabold leading-[0.95] tracking-[-0.04em] text-white">
              {activity.title.split(" ")[0]}
            </h4>
            <div className="flex w-full items-end justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/60">
                {activity.tag}
              </span>
              <span className="h-[2px] w-[80px] bg-[var(--color-haze)]" />
            </div>
            {/* corner registration marks — Swiss accent */}
            <span className="pointer-events-none absolute left-[var(--spacing-unit-sm)] top-[var(--spacing-unit-sm)] h-3 w-3 border-l border-t border-white/30" />
            <span className="pointer-events-none absolute right-[var(--spacing-unit-sm)] top-[var(--spacing-unit-sm)] h-3 w-3 border-r border-t border-white/30" />
            <span className="pointer-events-none absolute left-[var(--spacing-unit-sm)] bottom-[var(--spacing-unit-sm)] h-3 w-3 border-l border-b border-white/30" />
            <span className="pointer-events-none absolute right-[var(--spacing-unit-sm)] bottom-[var(--spacing-unit-sm)] h-3 w-3 border-r border-b border-white/30" />
          </div>
        )}
      </div>

      {/* Text block */}
      <div className={`col-span-12 md:col-span-5 [direction:ltr] md:pt-[var(--spacing-unit-md)]`}>
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--color-aqi-unhealthy)]">
          {activity.tag}
        </span>
        <h3 className="mt-[var(--spacing-unit-sm)] font-[family-name:var(--font-display)] text-[clamp(24px,2.8vw,36px)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--color-primary)]">
          {activity.title}
        </h3>
        <div className="mt-[var(--spacing-unit-xs)] flex flex-wrap items-baseline gap-x-[var(--spacing-unit-md)] gap-y-[2px] font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-on-surface-variant)]">
          <span>{activity.context}</span>
          <span className="text-[var(--color-outline)]/40">/</span>
          <span>{activity.period}</span>
        </div>
        <p className="mt-[var(--spacing-unit-md)] max-w-[44ch] text-[15px] leading-[1.65] text-[var(--color-on-surface-variant)]">
          {activity.description}
        </p>
      </div>
    </article>
  );
}
