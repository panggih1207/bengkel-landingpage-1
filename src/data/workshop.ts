import type {
  FaqItem,
  MotorcycleType,
  ServiceCategory,
  Testimonial,
  TimeSlot,
  WorkflowStep,
  WorkshopService,
} from '../types/workshop';

export const WORKSHOP_IMAGES = {
  heroBay: '/src/assets/images/moto_hero_garage_1798193220069.jpg',
  mechanicInspection: '/src/assets/images/moto_mechanic_engine_1798193220842.jpg',
  brakeDetail: '/src/assets/images/moto_brake_detail_1798193222027.jpg',
  waitingTerrace: '/src/assets/images/moto_waiting_terrace_1798193222040.jpg',
} as const;

export const MOTORCYCLE_TYPE_LABELS: Record<MotorcycleType, string> = {
  matic: 'Matic',
  bebek: 'Bebek',
  sport: 'Sport',
};

export const WORKSHOP_INFO = {
  name: 'Bengkel Panjoel',
  city: 'Purwokerto',
  tagline: 'Servis motor jujur, rapi, dan tanpa antre.',
  address: 'Jl. Gerilya Timur No. 48, Purwokerto Selatan, Banyumas',
  districtNote: 'Bengkel rumahan dengan peralatan lengkap · Parkir teduh di halaman',
  phoneDisplay: '0812-3456-7890',
  whatsappNumber: '6281234567890',
  hoursPrimary: 'Senin – Sabtu, 08.00 – 17.00 WIB',
  hoursSecondary: 'Minggu & hari libur nasional tutup',
  warrantyDays: 14,
  email: 'halo@bengkelpanjoel.id',
} as const;

export const SERVICE_CATEGORIES: { id: 'semua' | ServiceCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Layanan' },
  { id: 'rutin', label: 'Perawatan Rutin' },
  { id: 'cvt-mesin', label: 'CVT & Mesin' },
  { id: 'kaki-kelistrikan', label: 'Rem & Kelistrikan' },
];

export const WORKSHOP_SERVICES: WorkshopService[] = [
  {
    id: 'servis-berkala',
    code: '01',
    name: 'Tune Up & Servis Rutin',
    category: 'rutin',
    categoryLabel: 'Perawatan Rutin',
    shortDesc:
      'Perawatan berkala untuk motor injeksi maupun karburator supaya tarikan kembali enteng, mesin halus, dan pemakaian bensin lebih irit.',
    includes: [
      'Pembersihan throttle body / karburator & busi',
      'Cek filter udara, oli, rantai / rem & lampu',
      'Setel langsam & cek tekanan ban',
    ],
    priceFrom: 65000,
    durationMinutes: 60,
    featured: true,
    vehicleSupport: ['matic', 'bebek', 'sport'],
  },
  {
    id: 'ganti-oli',
    code: '02',
    name: 'Ganti Oli Mesin & Gardan',
    category: 'rutin',
    categoryLabel: 'Perawatan Rutin',
    shortDesc:
      'Penggantian oli mesin (serta oli gardan untuk matic) sesuai kekentalan standar pabrikan dengan pengecekan ringan sebelum jalan.',
    includes: [
      'Oli mesin berkualitas (pilihan merek tersedia)',
      'Pembersihan saringan oli kasar',
      'Cek tekanan ban & pelumasan kabel gas',
    ],
    priceFrom: 55000,
    durationMinutes: 25,
    vehicleSupport: ['matic', 'bebek', 'sport'],
  },
  {
    id: 'servis-cvt',
    code: '03',
    name: 'Servis CVT & V-Belt',
    category: 'cvt-mesin',
    categoryLabel: 'CVT & Mesin',
    shortDesc:
      'Solusi untuk tarikan awal gredeg, bunyi decit di area belakang, atau akselerasi motor matic yang terasa berat saat menanjak.',
    includes: [
      'Bongkar & bersihkan rumah CVT menyeluruh',
      'Cek kondisi roller, v-belt, kampas ganda & per',
      'Pelumasan ulang area pulley dengan grease khusus',
    ],
    priceFrom: 50000,
    durationMinutes: 50,
    featured: true,
    vehicleSupport: ['matic'],
  },
  {
    id: 'kelistrikan-aki',
    code: '04',
    name: 'Cek Kelistrikan, Aki & Injeksi',
    category: 'kaki-kelistrikan',
    categoryLabel: 'Rem & Kelistrikan',
    shortDesc:
      'Penelusuran gangguan lampu redup, starter sulit menyala, aki cepat tekor, atau indikator mesin berkedip menggunakan scanner injeksi.',
    includes: [
      'Pengukuran tegangan aki & sistem pengisian',
      'Pembacaan kode kerusakan ECU (motor injeksi)',
      'Pengecekan kabel, sekring & soket utama',
    ],
    priceFrom: 45000,
    durationMinutes: 40,
    vehicleSupport: ['matic', 'bebek', 'sport'],
  },
  {
    id: 'rem-rantai-kaki',
    code: '05',
    name: 'Rem, Ban & Rantai',
    category: 'kaki-kelistrikan',
    categoryLabel: 'Rem & Kelistrikan',
    shortDesc:
      'Perawatan pengereman cakram maupun tromol, penggantian ban luar/dalam, serta penyetelan rantai & komstir agar berkendara lebih aman.',
    includes: [
      'Bersihkan kaliper, cek kampas & minyak rem',
      'Setel ketegangan & pelumasan rantai (bebek/sport)',
      'Cek laher roda & kondisi alur ban',
    ],
    priceFrom: 35000,
    durationMinutes: 40,
    vehicleSupport: ['matic', 'bebek', 'sport'],
  },
  {
    id: 'infus-injektor',
    code: '06',
    name: 'Pembersihan Injektor & Ruang Bakar',
    category: 'cvt-mesin',
    categoryLabel: 'CVT & Mesin',
    shortDesc:
      'Mengangkat kerak karbon di ruang bakar dan saluran injektor agar pembakaran kembali optimal, suara mesin lebih tenang, dan responsif.',
    includes: [
      'Pembersihan injektor (infus cairan khusus)',
      'Cek kondisi busi & kabel koil',
      'Reset TP / ECM standar setelah servis',
    ],
    priceFrom: 85000,
    durationMinutes: 60,
    vehicleSupport: ['matic', 'bebek', 'sport'],
  },
];

export const TIME_SLOTS: TimeSlot[] = [
  { time: '08:30', label: '08.30 WIB', maxCapacity: 2 },
  { time: '10:00', label: '10.00 WIB', maxCapacity: 2 },
  { time: '11:30', label: '11.30 WIB', maxCapacity: 2 },
  { time: '13:30', label: '13.30 WIB', maxCapacity: 2 },
  { time: '15:00', label: '15.00 WIB', maxCapacity: 2 },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Booking jam dari HP',
    description: 'Pilih layanan, tanggal, dan jam kedatangan supaya motor langsung masuk ke dudukan servis.',
  },
  {
    number: '02',
    title: 'Cek bareng & estimasi jelas',
    description: 'Kondisi part diperlihatkan langsung dan total biaya disepakati sebelum dikerjakan.',
  },
  {
    number: '03',
    title: 'Dikerjakan teliti dengan alat lengkap',
    description: 'Walau bengkel rumahan, peralatan kunci, kompresor, dan scanner injeksi lengkap dan tertata.',
  },
  {
    number: '04',
    title: 'Tes jalan & garansi 14 hari',
    description: 'Motor dicoba terlebih dahulu sebelum diserahkan, lengkap dengan garansi jasa 14 hari.',
  },
];

export const PROOF_METRICS = [
  { value: '14 Hari', label: 'Garansi jasa pengerjaan' },
  { value: '±25 Menit', label: 'Estimasi ganti oli & cek ringan' },
  { value: 'Lengkap', label: 'Alat manual, kompresor & scanner' },
  { value: '4.9 / 5.0', label: 'Penilaian pelanggan Purwokerto' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Arif Nugroho',
    vehicle: 'Honda Vario 160 (2023)',
    service: 'Servis CVT & Ganti Oli',
    quote:
      'Tarikan awal sempat gredeg banget kalau macet di dekat alun-alun. Setelah dibongkar dan dibersihkan di sini, roller yang aus ditunjukkan langsung. Tempatnya rumahan tapi alatnya lengkap dan rapi.',
    visitMonth: 'November 2026',
  },
  {
    id: 'rev-2',
    name: 'Dwi Rahayu',
    vehicle: 'Honda Scoopy (2021)',
    service: 'Tune Up & Rem',
    quote:
      'Enak karena bisa booking jam lewat website dulu. Sampai rumah bengkelnya langsung dikerjakan, bisa duduk santai di teras teduh sambil nunggu tanpa kepanasan.',
    visitMonth: 'Oktober 2026',
  },
  {
    id: 'rev-3',
    name: 'Fajar Santoso',
    vehicle: 'Yamaha MX King (2020)',
    service: 'Cek Kelistrikan & Rantai',
    quote:
      'Starter sempat susah hidup dan lampu depan kedip. Dicek pakai alat dengan teliti ternyata cuma soket pengisian kotor, tidak langsung disuruh ganti aki baru. Jujur dan ramah.',
    visitMonth: 'Desember 2026',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apakah harga di website sudah termasuk sparepart?',
    answer:
      'Tarif yang tertera adalah estimasi awal jasa (khusus ganti oli sudah termasuk pilihan oli standar). Jika saat pembongkaran ada part seperti kampas rem, roller, atau busi yang perlu diganti, biayanya pasti dikonfirmasikan dulu.',
  },
  {
    id: 'faq-2',
    question: 'Motor apa saja yang bisa diservis di Bengkel Panjoel?',
    answer:
      'Kami khusus melayani sepeda motor harian: matic, bebek, maupun sport (injeksi dan karburator). Peralatan kami lengkap mulai dari bike lift, kompresor, kunci torsi, hingga scanner injeksi.',
  },
  {
    id: 'faq-3',
    question: 'Bagaimana cara mengubah atau membatalkan jadwal booking?',
    answer:
      'Buka tombol "Booking Servis" lalu masuk ke tab "Booking Saya". Anda dapat membatalkan jadwal yang tersimpan atau mengirim pesan perubahan jam langsung lewat WhatsApp.',
  },
  {
    id: 'faq-4',
    question: 'Metode pembayaran apa saja yang diterima?',
    answer:
      'Pembayaran dilakukan di tempat setelah motor selesai dicek dan diuji jalan. Kami menerima uang tunai, QRIS, maupun transfer bank.',
  },
];
