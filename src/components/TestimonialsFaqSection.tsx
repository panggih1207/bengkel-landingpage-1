import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, TESTIMONIALS } from '../data/workshop';

export function TestimonialsFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="testimoni" className="py-16 sm:py-24 bg-[#F7F8FA]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10 sm:mb-12">
          <p className="text-sm font-medium text-slate-500 mb-2">Pengalaman pelanggan</p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.14] tracking-[-0.025em] font-bold text-[#111827] max-w-[22ch]">
            Dipercaya pengendara motor harian di Purwokerto.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 pb-16 border-b border-slate-200">
          {TESTIMONIALS.map((item) => (
            <blockquote key={item.id} className="flex flex-col justify-between h-full">
              <div>
                <p className="text-xs text-slate-500 mb-3">
                  {item.service} <span aria-hidden="true">·</span> {item.visitMonth}
                </p>
                <p className="text-[0.95rem] leading-relaxed text-[#111827]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 pt-4 border-t border-slate-200/80">
                <p className="text-sm font-semibold text-[#111827]">{item.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">{item.vehicle}</p>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* FAQ block */}
        <div className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-slate-500 mb-2">Pertanyaan umum</p>
            <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#111827]">
              Hal yang sering ditanyakan sebelum datang.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Punya keluhan spesifik pada motor Anda? Cantumkan pada kolom catatan saat booking
              agar mekanik bisa menyiapkan pengecekan lebih awal.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-base font-semibold text-[#111827] group-hover:text-[#1D4ED8] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-[0.95rem] leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
