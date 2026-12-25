import { useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { TIME_SLOTS, WORKSHOP_IMAGES, WORKSHOP_INFO, WORKSHOP_SERVICES } from '../data/workshop';
import { getTodayDateString, getTomorrowDateString, isSunday } from '../utils/booking';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  activeBookingCount: number;
  onQuickStartBooking: (preset: { serviceId: string; date: string; timeSlot: string }) => void;
  onOpenHistory: () => void;
}

export function HeroSection({
  activeBookingCount,
  onQuickStartBooking,
  onOpenHistory,
}: HeroSectionProps) {
  const [selectedServiceId, setSelectedServiceId] = useState(WORKSHOP_SERVICES[0].id);
  const [selectedDate, setSelectedDate] = useState(getTomorrowDateString());
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1].time);
  const [dateError, setDateError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSunday(selectedDate)) {
      setDateError('Bengkel tutup setiap hari Minggu. Pilih Senin–Sabtu.');
      return;
    }
    setDateError('');
    onQuickStartBooking({
      serviceId: selectedServiceId,
      date: selectedDate,
      timeSlot: selectedTime,
    });
  };

  return (
    <section id="beranda" className="pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-slate-500 mb-4">
              Bengkel sepeda motor &amp; perawatan berkala · {WORKSHOP_INFO.city}
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.08] tracking-[-0.03em] font-bold text-[#111827] max-w-[16ch]">
              {WORKSHOP_INFO.tagline}
            </h1>

            <p className="mt-5 text-base sm:text-[1.0625rem] leading-relaxed text-slate-600 max-w-[50ch]">
              Bengkel rumahan dengan peralatan lengkap untuk motor matic, bebek, maupun sport.
              Estimasi biaya dijelaskan di awal, dan slot kedatangan bisa dipesan online agar tidak
              perlu menunggu lama.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() =>
                  onQuickStartBooking({
                    serviceId: selectedServiceId,
                    date: isSunday(selectedDate) ? getTomorrowDateString() : selectedDate,
                    timeSlot: selectedTime,
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Booking Servis</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#layanan"
                className="text-sm font-semibold text-[#111827] underline underline-offset-4 decoration-slate-300 hover:decoration-[#111827] transition-colors whitespace-nowrap"
              >
                Lihat daftar harga
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-slate-600">
              <span>Senin – Sabtu, 08.00 – 17.00 WIB</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Garansi jasa {WORKSHOP_INFO.warrantyDays} hari</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Teras tunggu teduh</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl bg-slate-200 aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[400px]">
              <ResilientImage
                src={WORKSHOP_IMAGES.heroBay}
                alt="Garasi rumah Bengkel Panjoel di Purwokerto yang rapi dengan dudukan servis motor, kompresor, dan peralatan lengkap"
                fallbackTitle="Area Servis Motor Bengkel Panjoel"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>

        {/* Full-width Quick Booking Strip directly below the hero split */}
        <form
          onSubmit={handleSubmit}
          aria-label="Booking servis cepat"
          className="mt-8 sm:mt-10 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
              <Calendar className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
              <span>Mulai booking cepat</span>
            </div>
            {activeBookingCount > 0 ? (
              <button
                type="button"
                onClick={onOpenHistory}
                className="text-xs font-medium text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 cursor-pointer tabular-nums"
              >
                Lihat {activeBookingCount} booking tersimpan
              </button>
            ) : (
              <span className="text-xs text-slate-500">
                Konfirmasi cepat tanpa perlu membuat akun
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-4">
              <label
                htmlFor="quick-service"
                className="block text-xs font-medium text-slate-600 mb-1.5"
              >
                Pilih layanan utama
              </label>
              <select
                id="quick-service"
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full h-11 px-3.5 text-sm text-[#111827] bg-[#F7F8FA] border border-slate-200 rounded-lg focus:bg-white focus:border-[#1D4ED8] transition-colors"
              >
                {WORKSHOP_SERVICES.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="quick-date"
                className="block text-xs font-medium text-slate-600 mb-1.5"
              >
                Tanggal kedatangan
              </label>
              <input
                id="quick-date"
                type="date"
                min={getTodayDateString()}
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  if (isSunday(e.target.value)) {
                    setDateError('Minggu tutup. Pilih hari Senin–Sabtu.');
                  } else {
                    setDateError('');
                  }
                }}
                className="w-full h-11 px-3.5 text-sm text-[#111827] bg-[#F7F8FA] border border-slate-200 rounded-lg focus:bg-white focus:border-[#1D4ED8] transition-colors tabular-nums"
              />
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="quick-time"
                className="block text-xs font-medium text-slate-600 mb-1.5"
              >
                Jam kedatangan
              </label>
              <select
                id="quick-time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full h-11 px-3.5 text-sm text-[#111827] bg-[#F7F8FA] border border-slate-200 rounded-lg focus:bg-white focus:border-[#1D4ED8] transition-colors tabular-nums"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot.time} value={slot.time}>
                    {slot.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <button
                type="submit"
                className="w-full h-11 px-5 text-sm font-semibold text-white bg-[#111827] rounded-lg hover:bg-slate-800 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
              >
                Lanjut Booking
              </button>
            </div>
          </div>

          {dateError && (
            <p role="alert" className="mt-2.5 text-xs font-medium text-amber-800">
              {dateError}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
