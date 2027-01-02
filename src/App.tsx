import { useEffect, useState } from 'react';
import { BookingDrawer, type DrawerTab } from './components/BookingDrawer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationFooterSection } from './components/LocationFooterSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsFaqSection } from './components/TestimonialsFaqSection';
import type { BookingRecord, WorkshopService } from './types/workshop';
import { loadBookings, saveBookings } from './utils/booking';

export default function App() {
  const [bookings, setBookings] = useState<BookingRecord[]>(() => loadBookings());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('buat');
  const [bookingPreset, setBookingPreset] = useState<{
    serviceId?: string;
    date?: string;
    timeSlot?: string;
  } | null>(null);

  useEffect(() => {
    saveBookings(bookings);
  }, [bookings]);

  const activeBookingCount = bookings.filter((b) => b.status === 'terjadwal').length;

  const openBooking = (preset?: { serviceId?: string; date?: string; timeSlot?: string }) => {
    setBookingPreset(preset ?? null);
    setDrawerTab('buat');
    setDrawerOpen(true);
  };

  const openHistory = () => {
    setDrawerTab('riwayat');
    setDrawerOpen(true);
  };

  const handleBookService = (service: WorkshopService) => {
    openBooking({ serviceId: service.id });
  };

  const handleCreateBooking = (record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
  };

  const handleCancelBooking = (id: string) => {
    setBookings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: 'dibatalkan' } : item)),
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#111827]">
      <Header onOpenBooking={() => openBooking()} />

      <main className="flex-1">
        <HeroSection
          activeBookingCount={activeBookingCount}
          onQuickStartBooking={(preset) => openBooking(preset)}
          onOpenHistory={openHistory}
        />
        <ServicesSection onBookService={handleBookService} />
        <ProcessSection onOpenBooking={() => openBooking()} />
        <TestimonialsFaqSection />
        <LocationFooterSection
          activeBookingCount={activeBookingCount}
          onOpenBooking={() => openBooking()}
          onOpenHistory={openHistory}
        />
      </main>

      <BookingDrawer
        isOpen={drawerOpen}
        initialTab={drawerTab}
        preset={bookingPreset}
        bookings={bookings}
        onClose={() => setDrawerOpen(false)}
        onCreateBooking={handleCreateBooking}
        onCancelBooking={handleCancelBooking}
      />
    </div>
  );
}
