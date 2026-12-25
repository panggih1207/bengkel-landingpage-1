import { PROOF_METRICS, WORKFLOW_STEPS, WORKSHOP_IMAGES } from '../data/workshop';
import { ResilientImage } from './ResilientImage';

interface ProcessSectionProps {
  onOpenBooking: () => void;
}

export function ProcessSection({ onOpenBooking }: ProcessSectionProps) {
  return (
    <section id="proses" className="py-16 sm:py-24 bg-[#0F172A] text-slate-100">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-slate-400 mb-2">Suasana &amp; peralatan bengkel</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.14] tracking-[-0.025em] font-bold text-white max-w-[20ch]">
              Sederhana seperti bengkel rumahan, tapi alat sudah lengkap.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-[0.95rem] leading-relaxed text-slate-300 lg:ml-auto max-w-[44ch]">
              Dikerjakan langsung di garasi rumah yang tertata rapi. Anda bisa menunggu santai di
              teras teduh sambil melihat proses pengerjaan motor dari dekat.
            </p>
          </div>
        </div>

        {/* Photographic showcase */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-14">
          <figure className="md:col-span-6 overflow-hidden rounded-2xl bg-slate-800 relative group">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <ResilientImage
                src={WORKSHOP_IMAGES.waitingTerrace}
                alt="Teras tunggu teduh di depan bengkel motor rumahan Bengkel Panjoel"
                fallbackTitle="Teras Tunggu Pelanggan"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/45 to-transparent">
              <p className="text-sm font-semibold text-white">Teras tunggu teduh &amp; santai</p>
              <p className="text-xs text-slate-200 mt-0.5">
                Duduk nyaman tepat di samping garasi sambil memantau servis motor.
              </p>
            </figcaption>
          </figure>

          <figure className="md:col-span-3 overflow-hidden rounded-2xl bg-slate-800 relative">
            <div className="aspect-[4/3] md:aspect-auto md:h-full w-full overflow-hidden">
              <ResilientImage
                src={WORKSHOP_IMAGES.mechanicInspection}
                alt="Mekanik Bengkel Panjoel sedang membersihkan CVT dan mengecek mesin motor matic"
                fallbackTitle="Servis Mesin & CVT"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/45 to-transparent">
              <p className="text-sm font-semibold text-white">Alat lengkap &amp; rapi</p>
              <p className="text-xs text-slate-200 mt-0.5">Kunci, kompresor &amp; scanner injeksi.</p>
            </figcaption>
          </figure>

          <figure className="md:col-span-3 overflow-hidden rounded-2xl bg-slate-800 relative">
            <div className="aspect-[4/3] md:aspect-auto md:h-full w-full overflow-hidden">
              <ResilientImage
                src={WORKSHOP_IMAGES.brakeDetail}
                alt="Pemeriksaan cakram rem, kaliper, dan roda depan sepeda motor"
                fallbackTitle="Pengecekan Rem & Roda"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/45 to-transparent">
              <p className="text-sm font-semibold text-white">Teliti &amp; terbuka</p>
              <p className="text-xs text-slate-200 mt-0.5">Part aus ditunjukkan sebelum ganti.</p>
            </figcaption>
          </figure>
        </div>

        {/* 4-step workflow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-slate-800">
          {WORKFLOW_STEPS.map((step) => (
            <div key={step.number}>
              <span className="font-mono text-xs text-blue-400 tabular-nums">{step.number}.</span>
              <h3 className="font-display text-lg font-semibold text-white mt-2">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Proof metrics row */}
        <div className="mt-14 pt-10 border-t border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 flex-1">
            {PROOF_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-white tabular-nums">
                  {metric.value}
                </p>
                <p className="text-xs text-slate-400 mt-1">{metric.label}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenBooking}
            className="px-6 py-3 text-sm font-semibold text-[#0F172A] bg-white rounded-lg hover:bg-slate-100 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 self-start lg:self-center cursor-pointer"
          >
            Ambil Slot Sekarang
          </button>
        </div>
      </div>
    </section>
  );
}
