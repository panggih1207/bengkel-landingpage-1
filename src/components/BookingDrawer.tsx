import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Search,
  X,
} from 'lucide-react';
import {
  MOTORCYCLE_TYPE_LABELS,
  TIME_SLOTS,
  WORKSHOP_INFO,
  WORKSHOP_SERVICES,
} from '../data/workshop';
import type { BookingDraft, BookingRecord, MotorcycleType } from '../types/workshop';
import {
  buildWhatsAppMessageUrl,
  formatDateIndo,
  formatDuration,
  formatRupiah,
  generateBookingCode,
  getTodayDateString,
  getTomorrowDateString,
  isSunday,
  validateIndonesianPhone,
} from '../utils/booking';

export type DrawerTab = 'buat' | 'riwayat';

interface BookingDrawerProps {
  isOpen: boolean;
  initialTab: DrawerTab;
  preset: { serviceId?: string; date?: string; timeSlot?: string } | null;
  bookings: BookingRecord[];
  onClose: () => void;
  onCreateBooking: (record: BookingRecord) => void;
  onCancelBooking: (id: string) => void;
}

const MOTORCYCLE_PLACEHOLDERS: Record<MotorcycleType, string> = {
  matic: 'Contoh: Honda Vario 160',
  bebek: 'Contoh: Honda Supra X 125',
  sport: 'Contoh: Yamaha Vixion / CB150R',
};

const DEFAULT_DRAFT = (): BookingDraft => ({
  serviceIds: [WORKSHOP_SERVICES[0].id],
  vehicleType: 'matic',
  vehicleModel: '',
  plateNumber: '',
  date: getTomorrowDateString(),
  timeSlot: TIME_SLOTS[1].time,
  customerName: '',
  phone: '',
  notes: '',
});

export function BookingDrawer({
  isOpen,
  initialTab,
  preset,
  bookings,
  onClose,
  onCreateBooking,
  onCancelBooking,
}: BookingDrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>(initialTab);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [draft, setDraft] = useState<BookingDraft>(DEFAULT_DRAFT);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedRecord, setConfirmedRecord] = useState<BookingRecord | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [historyQuery, setHistoryQuery] = useState('');
  const [pendingCancelId, setPendingCancelId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialTab);
    setConfirmedRecord(null);
    setPendingCancelId(null);
    setErrors({});
    setStep(1);

    if (preset) {
      const targetService = WORKSHOP_SERVICES.find((s) => s.id === preset.serviceId);
      const safeDate =
        preset.date && !isSunday(preset.date) ? preset.date : getTomorrowDateString();
      setDraft((prev) => ({
        ...prev,
        serviceIds: targetService ? [targetService.id] : prev.serviceIds,
        vehicleType:
          targetService && !targetService.vehicleSupport.includes(prev.vehicleType)
            ? targetService.vehicleSupport[0]
            : prev.vehicleType,
        date: safeDate,
        timeSlot: preset.timeSlot || prev.timeSlot,
      }));
    }
  }, [isOpen, initialTab, preset]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const availableServices = useMemo(
    () => WORKSHOP_SERVICES.filter((s) => s.vehicleSupport.includes(draft.vehicleType)),
    [draft.vehicleType],
  );

  const selectedServices = useMemo(
    () => WORKSHOP_SERVICES.filter((s) => draft.serviceIds.includes(s.id)),
    [draft.serviceIds],
  );

  const estimatedTotal = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.priceFrom, 0),
    [selectedServices],
  );

  const estimatedDuration = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.durationMinutes, 0),
    [selectedServices],
  );

  const getSlotRemaining = (date: string, time: string): number => {
    const slot = TIME_SLOTS.find((t) => t.time === time);
    if (!slot) return 0;
    const bookedCount = bookings.filter(
      (b) => b.status === 'terjadwal' && b.date === date && b.timeSlot === time,
    ).length;
    return Math.max(0, slot.maxCapacity - bookedCount);
  };

  const filteredBookings = useMemo(() => {
    const q = historyQuery.trim().toLowerCase();
    if (!q) return bookings;
    return bookings.filter(
      (b) =>
        b.bookingCode.toLowerCase().includes(q) ||
        b.customerName.toLowerCase().includes(q) ||
        b.vehicleModel.toLowerCase().includes(q) ||
        b.plateNumber.toLowerCase().includes(q),
    );
  }, [bookings, historyQuery]);

  if (!isOpen) return null;

  const handleVehicleTypeChange = (type: MotorcycleType) => {
    setDraft((prev) => {
      const supported = prev.serviceIds.filter((id) => {
        const svc = WORKSHOP_SERVICES.find((s) => s.id === id);
        return svc ? svc.vehicleSupport.includes(type) : false;
      });
      return {
        ...prev,
        vehicleType: type,
        serviceIds: supported.length > 0 ? supported : [WORKSHOP_SERVICES[0].id],
      };
    });
    setErrors((prev) => ({ ...prev, services: '' }));
  };

  const toggleService = (serviceId: string) => {
    setDraft((prev) => {
      const exists = prev.serviceIds.includes(serviceId);
      const next = exists
        ? prev.serviceIds.filter((id) => id !== serviceId)
        : [...prev.serviceIds, serviceId];
      return { ...prev, serviceIds: next };
    });
    setErrors((prev) => ({ ...prev, services: '' }));
  };

  const validateStep1 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (draft.serviceIds.length === 0) {
      nextErrors.services = 'Pilih minimal satu layanan servis motor.';
    }
    if (draft.vehicleModel.trim().length < 2) {
      nextErrors.vehicleModel = 'Masukkan merek dan tipe motor Anda.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!draft.date) {
      nextErrors.date = 'Pilih tanggal kedatangan.';
    } else if (draft.date < getTodayDateString()) {
      nextErrors.date = 'Tanggal tidak boleh di masa lalu.';
    } else if (isSunday(draft.date)) {
      nextErrors.date = 'Bengkel tutup setiap hari Minggu. Pilih Senin–Sabtu.';
    }

    if (getSlotRemaining(draft.date, draft.timeSlot) === 0) {
      nextErrors.timeSlot = 'Slot jam ini sudah penuh. Pilih jam lainnya.';
    }

    if (draft.customerName.trim().length < 2) {
      nextErrors.customerName = 'Masukkan nama lengkap Anda.';
    }
    if (!validateIndonesianPhone(draft.phone)) {
      nextErrors.phone = 'Masukkan nomor WhatsApp yang valid (contoh: 081234567890).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleConfirmBooking = () => {
    if (!validateStep1()) {
      setStep(1);
      return;
    }
    if (!validateStep2()) {
      setStep(2);
      return;
    }

    const record: BookingRecord = {
      ...draft,
      vehicleModel: draft.vehicleModel.trim(),
      plateNumber: draft.plateNumber.trim().toUpperCase(),
      customerName: draft.customerName.trim(),
      phone: draft.phone.trim(),
      notes: draft.notes.trim(),
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      bookingCode: generateBookingCode(),
      estimatedTotal,
      estimatedDuration,
      serviceNames: selectedServices.map((s) => s.name),
      status: 'terjadwal',
      createdAt: new Date().toISOString(),
    };

    onCreateBooking(record);
    setConfirmedRecord(record);
  };

  const handleResetAndNew = () => {
    setConfirmedRecord(null);
    setDraft(DEFAULT_DRAFT());
    setErrors({});
    setStep(1);
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      // Clipboard API may be restricted in some frames
    }
  };

  const activeCount = bookings.filter((b) => b.status === 'terjadwal').length;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
    >
      <div
        className="absolute inset-0 bg-slate-900/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg bg-white h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-6 pt-5 pb-4 border-b border-slate-200">
          <div className="flex items-center justify-between gap-4">
            <h2
              id="booking-drawer-title"
              className="font-display text-lg font-bold tracking-tight text-[#111827]"
            >
              Booking Servis Motor
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup panel booking"
              className="p-2 -mr-2 text-slate-500 hover:text-[#111827] rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Menu booking"
            className="mt-4 flex items-center gap-1 p-1 bg-[#F7F8FA] border border-slate-200 rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'buat'}
              onClick={() => setActiveTab('buat')}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                activeTab === 'buat'
                  ? 'bg-white text-[#111827] shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                  : 'text-slate-600 hover:text-[#111827]'
              }`}
            >
              Buat Booking
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'riwayat'}
              onClick={() => setActiveTab('riwayat')}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer tabular-nums ${
                activeTab === 'riwayat'
                  ? 'bg-white text-[#111827] shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                  : 'text-slate-600 hover:text-[#111827]'
              }`}
            >
              Booking Saya{activeCount > 0 ? ` (${activeCount})` : ''}
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {activeTab === 'buat' ? (
            confirmedRecord ? (
              <div className="py-2">
                <div className="flex items-start gap-3 mb-6">
                  <CheckCircle2
                    className="w-6 h-6 text-[#1D4ED8] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#111827]">
                      Jadwal servis berhasil dicatat
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Simpan kode booking di bawah atau langsung kirim konfirmasi melalui WhatsApp
                      agar slot pengerjaan motor Anda disiapkan.
                    </p>
                  </div>
                </div>

                <div className="bg-[#F7F8FA] border border-slate-200 rounded-xl p-5 flex items-center justify-between gap-4 mb-6">
                  <div>
                    <span className="block text-xs text-slate-500">Kode Booking</span>
                    <span className="font-mono text-2xl font-medium text-[#111827] tracking-tight tabular-nums">
                      {confirmedRecord.bookingCode}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(confirmedRecord.bookingCode)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#111827] bg-white border border-slate-200 rounded-lg hover:border-slate-300 transition-colors cursor-pointer"
                  >
                    {copiedCode === confirmedRecord.bookingCode ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Salin kode</span>
                      </>
                    )}
                  </button>
                </div>

                <dl className="divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Jadwal</dt>
                    <dd className="text-right font-medium text-[#111827] tabular-nums">
                      {formatDateIndo(confirmedRecord.date)}, {confirmedRecord.timeSlot} WIB
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Motor</dt>
                    <dd className="text-right font-medium text-[#111827]">
                      {MOTORCYCLE_TYPE_LABELS[confirmedRecord.vehicleType]} —{' '}
                      {confirmedRecord.vehicleModel}
                      {confirmedRecord.plateNumber ? ` (${confirmedRecord.plateNumber})` : ''}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Layanan</dt>
                    <dd className="text-right font-medium text-[#111827]">
                      {confirmedRecord.serviceNames.join(', ')}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500">Estimasi awal</dt>
                    <dd className="text-right font-mono font-medium text-[#111827] tabular-nums">
                      {formatRupiah(confirmedRecord.estimatedTotal)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={buildWhatsAppMessageUrl(confirmedRecord)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Kirim Konfirmasi ke WhatsApp</span>
                  </a>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveTab('riwayat')}
                      className="px-4 py-2.5 text-sm font-medium text-[#111827] bg-white border border-slate-200 rounded-lg hover:border-slate-300 transition-colors cursor-pointer"
                    >
                      Lihat Booking Saya
                    </button>
                    <button
                      type="button"
                      onClick={handleResetAndNew}
                      className="px-4 py-2.5 text-sm font-medium text-slate-600 bg-[#F7F8FA] rounded-lg hover:text-[#111827] transition-colors cursor-pointer"
                    >
                      Booking Baru
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                {/* Step indicator */}
                <div className="flex items-center gap-4 pb-5 mb-6 border-b border-slate-200 text-xs font-medium">
                  {[
                    { num: 1 as const, label: '01. Layanan' },
                    { num: 2 as const, label: '02. Jadwal' },
                    { num: 3 as const, label: '03. Ringkasan' },
                  ].map((item) => (
                    <button
                      key={item.num}
                      type="button"
                      onClick={() => {
                        if (item.num < step) setStep(item.num);
                      }}
                      className={`pb-1.5 border-b-2 transition-colors whitespace-nowrap ${
                        step === item.num
                          ? 'border-[#1D4ED8] text-[#111827] font-semibold'
                          : step > item.num
                            ? 'border-transparent text-[#1D4ED8] cursor-pointer'
                            : 'border-transparent text-slate-400 cursor-default'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <span className="block text-sm font-semibold text-[#111827] mb-2.5">
                        Jenis sepeda motor
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {(['matic', 'bebek', 'sport'] as const).map((type) => {
                          const isSelected = draft.vehicleType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => handleVehicleTypeChange(type)}
                              className={`py-2.5 px-3 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#111827] text-white border-[#111827]'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              {MOTORCYCLE_TYPE_LABELS[type]}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="block text-sm font-semibold text-[#111827] mb-1">
                        Pilih layanan (bisa lebih dari satu)
                      </span>
                      <p className="text-xs text-slate-500 mb-3">
                        Total estimasi dan durasi dihitung otomatis.
                      </p>

                      <div className="space-y-2">
                        {availableServices.map((service) => {
                          const checked = draft.serviceIds.includes(service.id);
                          return (
                            <button
                              key={service.id}
                              type="button"
                              onClick={() => toggleService(service.id)}
                              className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                                checked
                                  ? 'border-[#1D4ED8] bg-[#1D4ED8]/[0.04]'
                                  : 'border-slate-200 bg-white hover:border-slate-300'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <span
                                  className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                                    checked
                                      ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                                      : 'border-slate-300 bg-white'
                                  }`}
                                  aria-hidden="true"
                                >
                                  {checked && <Check className="w-3 h-3 stroke-[3]" />}
                                </span>
                                <div>
                                  <p className="text-sm font-semibold text-[#111827]">
                                    {service.name}
                                  </p>
                                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                                    ±{formatDuration(service.durationMinutes)}
                                  </p>
                                </div>
                              </div>
                              <span className="font-mono text-xs sm:text-sm font-medium text-[#111827] whitespace-nowrap shrink-0 tabular-nums">
                                {formatRupiah(service.priceFrom)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      {errors.services && (
                        <p role="alert" className="mt-2 text-xs font-medium text-amber-800">
                          {errors.services}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-200">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="vehicle-model"
                          className="block text-sm font-medium text-[#111827] mb-1.5"
                        >
                          Merek &amp; tipe motor
                        </label>
                        <input
                          id="vehicle-model"
                          type="text"
                          placeholder={MOTORCYCLE_PLACEHOLDERS[draft.vehicleType]}
                          value={draft.vehicleModel}
                          onChange={(e) => {
                            setDraft((prev) => ({ ...prev, vehicleModel: e.target.value }));
                            setErrors((prev) => ({ ...prev, vehicleModel: '' }));
                          }}
                          className="w-full h-11 px-3.5 text-sm bg-[#F7F8FA] border border-slate-200 rounded-lg focus:bg-white focus:border-[#1D4ED8] transition-colors"
                        />
                        {errors.vehicleModel && (
                          <p role="alert" className="mt-1.5 text-xs font-medium text-amber-800">
                            {errors.vehicleModel}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="plate-number"
                          className="block text-sm font-medium text-[#111827] mb-1.5"
                        >
                          Plat nomor
                        </label>
                        <input
                          id="plate-number"
                          type="text"
                          placeholder="R 4521 AB"
                          value={draft.plateNumber}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              plateNumber: e.target.value.toUpperCase(),
                            }))
                          }
                          className="w-full h-11 px-3.5 font-mono text-sm uppercase bg-[#F7F8FA] border border-slate-200 rounded-lg focus:bg-white focus:border-[#1D4ED8] transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-semibold text-[#111827] mb-1.5"
                      >
                        Tanggal kedatangan
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={getTodayDateString()}
                        value={draft.date}
                        onChange={(e) => {
                          setDraft((prev) => ({ ...prev, date: e.target.value }));
                          setErrors((prev) => ({ ...prev, date: '' }));
                        }}
                        className="w-full h-11 px-3.5 text-sm bg-[#F7F8FA] border border-slate-200 rounded-lg focus:bg-white focus:border-[#1D4ED8] transition-colors tabular-nums"
                      />
                      {errors.date ? (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-amber-800">
                          {errors.date}
                        </p>
                      ) : (
                        <p className="mt-1.5 text-xs text-slate-500">
                          {WORKSHOP_INFO.hoursPrimary}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="block text-sm font-semibold text-[#111827] mb-2.5">
                        Pilih slot jam
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {TIME_SLOTS.map((slot) => {
                          const remaining = getSlotRemaining(draft.date, slot.time);
                          const isFull = remaining === 0;
                          const isSelected = draft.timeSlot === slot.time;
                          return (
                            <button
                              key={slot.time}
                              type="button"
                              disabled={isFull}
                              onClick={() => {
                                setDraft((prev) => ({ ...prev, timeSlot: slot.time }));
                                setErrors((prev) => ({ ...prev, timeSlot: '' }));
                              }}
                              className={`p-3 rounded-lg border text-left transition-colors ${
                                isFull
                                  ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                                  : isSelected
                                    ? 'border-[#1D4ED8] bg-[#1D4ED8]/[0.05] text-[#111827] cursor-pointer'
                                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 cursor-pointer'
                              }`}
                            >
                              <span className="block text-sm font-semibold tabular-nums">
                                {slot.label}
                              </span>
                              <span
                                className={`block text-[11px] mt-0.5 tabular-nums ${
                                  isFull
                                    ? 'text-slate-400'
                                    : remaining === 1
                                      ? 'text-amber-700 font-medium'
                                      : 'text-slate-500'
                                }`}
                              >
                                {isFull ? 'Penuh' : `Sisa ${remaining} slot`}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      {errors.timeSlot && (
                        <p role="alert" className="mt-2 text-xs font-medium text-amber-800">
                          {errors.timeSlot}
                        </p>
                      )}
                    </div>

                    <div className="pt-4 border-t border-slate-200 space-y-4">
                      <div>
                        <label
                          htmlFor="customer-name"
                          className="block text-sm font-medium text-[#111827] mb-1.5"
                        >
                          Nama lengkap
                        </label>
                        <input
                          id="customer-name"
                          type="text"
                          placeholder="Nama pemilik motor"
                          value={draft.customerName}
                          onChange={(e) => {
                            setDraft((prev) => ({ ...prev, customerName: e.target.value }));
                            setErrors((prev) => ({ ...prev, customerName: '' }));
                          }}
                          className="w-full h-11 px-3.5 text-sm bg-[#F7F8FA] border border-slate-200 rounded-lg focus:bg-white focus:border-[#1D4ED8] transition-colors"
                        />
                        {errors.customerName && (
                          <p role="alert" className="mt-1.5 text-xs font-medium text-amber-800">
                            {errors.customerName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="customer-phone"
                          className="block text-sm font-medium text-[#111827] mb-1.5"
                        >
                          Nomor WhatsApp aktif
                        </label>
                        <input
                          id="customer-phone"
                          type="tel"
                          placeholder="081234567890"
                          value={draft.phone}
                          onChange={(e) => {
                            setDraft((prev) => ({ ...prev, phone: e.target.value }));
                            setErrors((prev) => ({ ...prev, phone: '' }));
                          }}
                          className="w-full h-11 px-3.5 font-mono text-sm bg-[#F7F8FA] border border-slate-200 rounded-lg focus:bg-white focus:border-[#1D4ED8] transition-colors tabular-nums"
                        />
                        {errors.phone && (
                          <p role="alert" className="mt-1.5 text-xs font-medium text-amber-800">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="customer-notes"
                          className="block text-sm font-medium text-[#111827] mb-1.5"
                        >
                          Catatan keluhan (opsional)
                        </label>
                        <textarea
                          id="customer-notes"
                          rows={3}
                          placeholder="Misal: tarikan awal gredeg, rem belakang kurang pakem, atau starter susah hidup pagi hari."
                          value={draft.notes}
                          onChange={(e) => setDraft((prev) => ({ ...prev, notes: e.target.value }))}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F8FA] border border-slate-200 rounded-lg focus:bg-white focus:border-[#1D4ED8] transition-colors resize-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#111827]">
                        Periksa kembali data booking
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Tidak ada pembayaran online. Biaya pasti dikonfirmasi setelah pengecekan
                        fisik di bengkel.
                      </p>
                    </div>

                    <dl className="divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                      <div className="py-3.5 flex justify-between gap-4">
                        <dt className="text-slate-500">Pemilik</dt>
                        <dd className="text-right font-medium text-[#111827]">
                          {draft.customerName}
                        </dd>
                      </div>
                      <div className="py-3.5 flex justify-between gap-4">
                        <dt className="text-slate-500">WhatsApp</dt>
                        <dd className="text-right font-mono text-[#111827] tabular-nums">
                          {draft.phone}
                        </dd>
                      </div>
                      <div className="py-3.5 flex justify-between gap-4">
                        <dt className="text-slate-500">Motor</dt>
                        <dd className="text-right font-medium text-[#111827]">
                          {MOTORCYCLE_TYPE_LABELS[draft.vehicleType]} — {draft.vehicleModel}
                          {draft.plateNumber ? ` (${draft.plateNumber})` : ''}
                        </dd>
                      </div>
                      <div className="py-3.5 flex justify-between gap-4">
                        <dt className="text-slate-500">Jadwal</dt>
                        <dd className="text-right font-medium text-[#111827] tabular-nums">
                          {formatDateIndo(draft.date)}
                          <br />
                          <span className="text-slate-600 font-normal">
                            Pukul {draft.timeSlot} WIB
                          </span>
                        </dd>
                      </div>
                      <div className="py-3.5">
                        <dt className="text-slate-500 mb-2">Layanan dipilih</dt>
                        <dd className="space-y-1.5">
                          {selectedServices.map((s) => (
                            <div key={s.id} className="flex justify-between gap-4">
                              <span className="text-[#111827]">{s.name}</span>
                              <span className="font-mono text-slate-700 tabular-nums shrink-0">
                                {formatRupiah(s.priceFrom)}
                              </span>
                            </div>
                          ))}
                        </dd>
                      </div>
                      {draft.notes.trim() && (
                        <div className="py-3.5">
                          <dt className="text-slate-500 mb-1">Catatan keluhan</dt>
                          <dd className="text-[#111827] leading-relaxed">{draft.notes}</dd>
                        </div>
                      )}
                    </dl>
                  </div>
                )}
              </div>
            )
          ) : (
            <div>
              {bookings.length > 0 && (
                <div className="relative mb-5">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={historyQuery}
                    onChange={(e) => setHistoryQuery(e.target.value)}
                    placeholder="Cari kode booking, nama, atau plat..."
                    aria-label="Cari riwayat booking"
                    className="w-full h-10 pl-10 pr-4 text-sm bg-[#F7F8FA] border border-slate-200 rounded-lg focus:bg-white focus:border-[#1D4ED8] transition-colors"
                  />
                </div>
              )}

              {filteredBookings.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-base font-semibold text-[#111827]">
                    {bookings.length === 0
                      ? 'Belum ada booking tersimpan'
                      : 'Tidak ada booking yang cocok'}
                  </p>
                  <p className="text-sm text-slate-500 mt-1.5 max-w-[30ch] mx-auto">
                    {bookings.length === 0
                      ? 'Booking servis motor yang Anda buat di perangkat ini akan tampil rapi di sini.'
                      : 'Coba kata kunci kode booking, nama, atau plat nomor yang lain.'}
                  </p>
                  {bookings.length === 0 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('buat')}
                      className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors cursor-pointer"
                    >
                      Buat Booking Pertama
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredBookings.map((record) => {
                    const isCancelled = record.status === 'dibatalkan';
                    return (
                      <article
                        key={record.id}
                        className="border border-slate-200 rounded-xl p-4 bg-[#F7F8FA]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                              <span className="font-mono font-medium text-[#111827] tabular-nums">
                                {record.bookingCode}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span
                                className={
                                  isCancelled
                                    ? 'text-slate-500 font-medium'
                                    : 'text-[#1D4ED8] font-medium'
                                }
                              >
                                Status: {isCancelled ? 'Dibatalkan' : 'Terjadwal'}
                              </span>
                            </div>
                            <h3 className="text-sm font-semibold text-[#111827] mt-1">
                              {record.vehicleModel}
                              {record.plateNumber ? ` (${record.plateNumber})` : ''}
                            </h3>
                          </div>
                          <span className="font-mono text-sm font-medium text-[#111827] tabular-nums shrink-0">
                            {formatRupiah(record.estimatedTotal)}
                          </span>
                        </div>

                        <p className="text-xs text-slate-600 mt-2">
                          {record.serviceNames.join(', ')}
                        </p>
                        <p className="text-xs text-slate-500 mt-1 tabular-nums">
                          {formatDateIndo(record.date)}, pukul {record.timeSlot} WIB
                        </p>

                        {!isCancelled && (
                          <div className="mt-3.5 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                            <a
                              href={buildWhatsAppMessageUrl(record)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4"
                            >
                              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Kirim ke WhatsApp</span>
                            </a>

                            {pendingCancelId === record.id ? (
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    onCancelBooking(record.id);
                                    setPendingCancelId(null);
                                  }}
                                  className="px-2.5 py-1 text-xs font-semibold text-white bg-amber-700 rounded hover:bg-amber-800 cursor-pointer"
                                >
                                  Ya, batalkan
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setPendingCancelId(null)}
                                  className="px-2 py-1 text-xs font-medium text-slate-600 hover:text-[#111827] cursor-pointer"
                                >
                                  Tidak
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setPendingCancelId(record.id)}
                                className="text-xs font-medium text-slate-500 hover:text-amber-800 cursor-pointer"
                              >
                                Batalkan jadwal
                              </button>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sticky Drawer Footer for Create Flow */}
        {activeTab === 'buat' && !confirmedRecord && (
          <div className="px-6 py-4 bg-white border-t border-slate-200">
            <div className="flex items-baseline justify-between gap-4 mb-3 text-xs">
              <span className="text-slate-500 tabular-nums">
                {selectedServices.length} layanan · ±{formatDuration(estimatedDuration)}
              </span>
              <div className="text-right">
                <span className="text-slate-500 mr-1.5">Estimasi awal</span>
                <span className="font-mono text-base font-semibold text-[#111827] tabular-nums">
                  {formatRupiah(estimatedTotal)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep((prev) => (prev - 1) as 1 | 2)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-[#111827] bg-[#F7F8FA] border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Kembali</span>
                </button>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>{step === 1 ? 'Pilih Jadwal' : 'Lihat Ringkasan'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirmBooking}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#111827] rounded-lg hover:bg-slate-800 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Konfirmasi Booking</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
