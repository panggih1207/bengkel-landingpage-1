import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES, WORKSHOP_SERVICES } from '../data/workshop';
import type { ServiceCategory, WorkshopService } from '../types/workshop';
import { formatDuration, formatRupiah } from '../utils/booking';

interface ServicesSectionProps {
  onBookService: (service: WorkshopService) => void;
}

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'semua' | ServiceCategory>('semua');

  const filteredServices =
    activeCategory === 'semua'
      ? WORKSHOP_SERVICES
      : WORKSHOP_SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section id="layanan" className="py-16 sm:py-24 bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-2">Layanan &amp; tarif</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.14] tracking-[-0.025em] font-bold text-[#111827] max-w-[20ch]">
              Estimasi jelas sebelum motor dibongkar.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori layanan"
            className="flex items-center gap-1 p-1 bg-[#F7F8FA] border border-slate-200 rounded-lg overflow-x-auto max-w-full"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#111827] shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-[#111827]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {filteredServices.map((service) => {
            let spanClass = 'md:col-span-6';
            if (activeCategory === 'semua') {
              if (service.featured) {
                spanClass = 'md:col-span-7';
              } else if (service.id === 'ganti-oli' || service.id === 'kelistrikan-aki') {
                spanClass = 'md:col-span-5';
              }
            }
            const supportText =
              service.vehicleSupport.length === 3
                ? 'Matic, Bebek & Sport'
                : service.vehicleSupport.includes('matic') && service.vehicleSupport.length === 1
                  ? 'Khusus Matic'
                  : 'Motor Harian';

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between bg-[#F7F8FA] border border-slate-200 rounded-2xl p-6 sm:p-7 hover:border-slate-300 transition-colors ${spanClass}`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono tabular-nums text-slate-600">
                        {service.code}.
                      </span>
                      <span>{service.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{formatDuration(service.durationMinutes)}</span>
                    </div>
                    <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                      {supportText}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-[1.35rem] font-semibold tracking-tight text-[#111827]">
                    {service.name}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-[0.95rem] leading-relaxed text-slate-600 max-w-[58ch]">
                    {service.shortDesc}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-[13px] text-slate-600">
                    {service.includes.map((point) => (
                      <li key={point} className="flex items-baseline gap-2.5">
                        <span aria-hidden="true" className="text-slate-400">
                          —
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-200/80 flex items-center justify-between gap-4">
                  <div>
                    <span className="block text-[11px] text-slate-500">Mulai dari</span>
                    <span className="font-mono text-base sm:text-lg font-medium text-[#111827] tabular-nums">
                      {formatRupiah(service.priceFrom)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookService(service)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#1D4ED8] bg-white border border-slate-200 rounded-lg hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Pilih layanan</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-xs sm:text-[13px] text-slate-500 max-w-[68ch]">
          Catatan: Harga di atas adalah estimasi awal jasa servis sepeda motor (ganti oli sudah
          termasuk oli standar). Penggantian sparepart tambahan selalu dikonfirmasi terlebih dahulu.
        </p>
      </div>
    </section>
  );
}
