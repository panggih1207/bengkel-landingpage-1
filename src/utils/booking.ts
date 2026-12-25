import type { BookingRecord } from '../types/workshop';
import { MOTORCYCLE_TYPE_LABELS, WORKSHOP_INFO } from '../data/workshop';

const STORAGE_KEY = 'bengkel_panjoel_bookings_v2';

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} menit`;
  const hours = Math.floor(minutes / 60);
  const rem = minutes % 60;
  if (rem === 0) return `${hours} jam`;
  return `${hours} jam ${rem} menit`;
}

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTomorrowDateString(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  if (date.getDay() === 0) {
    date.setDate(date.getDate() + 1);
  }
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDateIndo(dateStr: string): string {
  if (!dateStr) return '-';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const date = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function isSunday(dateStr: string): boolean {
  if (!dateStr) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return false;
  return new Date(y, m - 1, d).getDay() === 0;
}

export function validateIndonesianPhone(raw: string): boolean {
  const digits = raw.replace(/[\s\-()]/g, '');
  return /^(\+62|62|0)8[1-9][0-9]{7,10}$/.test(digits);
}

export function generateBookingCode(): string {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `BP-${random}`;
}

export function loadBookings(): BookingRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookings(bookings: BookingRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function buildWhatsAppMessageUrl(record: BookingRecord): string {
  const lines = [
    `Halo ${WORKSHOP_INFO.name} (${WORKSHOP_INFO.city}), saya ingin konfirmasi booking servis motor:`,
    ``,
    `Kode Booking: ${record.bookingCode}`,
    `Nama: ${record.customerName}`,
    `No. WA: ${record.phone}`,
    `Motor: ${MOTORCYCLE_TYPE_LABELS[record.vehicleType]} — ${record.vehicleModel}${record.plateNumber ? ` (${record.plateNumber.toUpperCase()})` : ''}`,
    `Layanan: ${record.serviceNames.join(', ')}`,
    `Jadwal: ${formatDateIndo(record.date)}, pukul ${record.timeSlot} WIB`,
    `Estimasi Awal: ${formatRupiah(record.estimatedTotal)}`,
  ];

  if (record.notes.trim()) {
    lines.push(`Catatan: ${record.notes.trim()}`);
  }

  lines.push(``, `Terima kasih.`);
  return `https://wa.me/${WORKSHOP_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildQuickWhatsAppUrl(message?: string): string {
  const text =
    message ??
    `Halo ${WORKSHOP_INFO.name} (${WORKSHOP_INFO.city}), saya ingin tanya keluhan atau jadwal servis motor.`;
  return `https://wa.me/${WORKSHOP_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
