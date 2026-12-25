export type ServiceCategory = 'rutin' | 'cvt-mesin' | 'kaki-kelistrikan';

export type MotorcycleType = 'matic' | 'bebek' | 'sport';

export type BookingStatus = 'terjadwal' | 'dibatalkan';

export interface WorkshopService {
  id: string;
  code: string;
  name: string;
  category: ServiceCategory;
  categoryLabel: string;
  shortDesc: string;
  includes: string[];
  priceFrom: number;
  durationMinutes: number;
  featured?: boolean;
  vehicleSupport: MotorcycleType[];
}

export interface TimeSlot {
  time: string;
  label: string;
  maxCapacity: number;
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  vehicle: string;
  service: string;
  quote: string;
  visitMonth: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingDraft {
  serviceIds: string[];
  vehicleType: MotorcycleType;
  vehicleModel: string;
  plateNumber: string;
  date: string;
  timeSlot: string;
  customerName: string;
  phone: string;
  notes: string;
}

export interface BookingRecord extends BookingDraft {
  id: string;
  bookingCode: string;
  estimatedTotal: number;
  estimatedDuration: number;
  serviceNames: string[];
  status: BookingStatus;
  createdAt: string;
}
