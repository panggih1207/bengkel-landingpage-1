import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { WORKSHOP_INFO } from '../data/workshop';
import { buildQuickWhatsAppUrl } from '../utils/booking';

interface LocationFooterSectionProps {
  activeBookingCount: number;
  onOpenBooking: () => void;
  onOpenHistory: () => void;
}

export function LocationFooterSection({
  activeBookingCount,
  onOpenBooking,
  onOpenHistory,
}: LocationFooterSectionProps) {
  return (
    <>
      <section id="lokasi" className="py-16 sm:py-24 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-slate-500 mb-2">Kunjungan &amp; kontak</p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.14] tracking-[-0.025em] font-bold text-[#111827] max-w-[18ch]">
                Mudah dijangkau, siap melayani tanpa ribet.
              </h2>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-slate-200">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
                    <MapPin className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    <span>Alamat bengkel</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {WORKSHOP_INFO.address}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{WORKSHOP_INFO.districtNote}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
                    <Clock className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    <span>Jam operasional</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {WORKSHOP_INFO.hoursPrimary}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{WORKSHOP_INFO.hoursSecondary}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
                    <Phone className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    <span>Telepon &amp; WhatsApp</span>
                  </div>
                  <p className="mt-2 font-mono text-sm text-[#111827] tabular-nums">
                    {WORKSHOP_INFO.phoneDisplay}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{WORKSHOP_INFO.email}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
                    <MessageCircle className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    <span>Konsultasi keluhan</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Bingung memilih layanan? Kirim keluhan motor melalui WhatsApp.
                  </p>
                  <a
                    href={buildQuickWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4"
                  >
                    <span>Chat WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#F7F8FA] border border-slate-200 rounded-2xl p-6 sm:p-8">
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111827]">
                  Jadwalkan servis dalam kurang dari 1 menit.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Pilih layanan, tentukan tanggal &amp; jam, lalu dapatkan kode booking instan yang
                  siap dikirim ke WhatsApp admin bengkel.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] active:scale-[0.99] transition-all cursor-pointer"
                  >
                    <span>Buka Form Booking Online</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {activeBookingCount > 0 && (
                    <button
                      type="button"
                      onClick={onOpenHistory}
                      className="w-full px-5 py-3 text-sm font-semibold text-[#111827] bg-white border border-slate-200 rounded-lg hover:border-slate-300 transition-colors cursor-pointer tabular-nums"
                    >
                      Cek Riwayat Booking ({activeBookingCount})
                    </button>
                  )}
                </div>

                <p className="mt-4 text-xs text-slate-500">
                  Tidak perlu membuat akun. Pembayaran dilakukan langsung di bengkel setelah
                  pengerjaan selesai.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#F7F8FA] border-t border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-bold tracking-tight text-[#111827]">
              {WORKSHOP_INFO.name}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              © 2026 {WORKSHOP_INFO.name}. Seluruh hak cipta dilindungi.
            </p>
          </div>

          <nav aria-label="Navigasi footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
            <a href="#layanan" className="hover:text-[#111827] transition-colors">
              Layanan
            </a>
            <a href="#proses" className="hover:text-[#111827] transition-colors">
              Proses Kerja
            </a>
            <a href="#testimoni" className="hover:text-[#111827] transition-colors">
              Testimoni
            </a>
            <button
              type="button"
              onClick={onOpenBooking}
              className="hover:text-[#111827] transition-colors cursor-pointer"
            >
              Booking Online
            </button>
          </nav>
        </div>
      </footer>
    </>
  );
}
