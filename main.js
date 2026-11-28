(() => {
  "use strict";

  /* ==========================================================
     KONFIGURASI - ganti di sini saat info owner sudah lengkap
     ========================================================== */
  const CONFIG = {
    // Format internasional tanpa +, spasi, atau strip. Contoh: "6281234567890"
    whatsappNumber: "62XXXXXXXXXX",
    businessName: "Panjoel Garage",
    generalMessage: "Halo Panjoel Garage, saya mau tanya dan booking servis.",
  };

  if (!/^\d{8,15}$/.test(CONFIG.whatsappNumber)) {
    console.warn("[Panjoel Garage] Nomor WhatsApp belum diisi. Ubah CONFIG.whatsappNumber di main.js.");
  }

  const waLink = (text) =>
    `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;

  /* ---------- Semua tombol/link WhatsApp umum ---------- */
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = waLink(CONFIG.generalMessage);
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- Menu mobile ---------- */
  const menuBtn = document.querySelector(".menu-toggle");
  const menu = document.getElementById("mobile-menu");

  const setMenu = (open) => {
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  };

  menuBtn.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) {
      setMenu(false);
      menuBtn.focus();
    }
  });
  window.matchMedia("(min-width: 768px)").addEventListener("change", (e) => {
    if (e.matches) setMenu(false);
  });

  /* ---------- Form booking ---------- */
  const form = document.getElementById("booking-form");
  const { nama, kendaraan, layanan, tanggal } = form.elements;
  const statusEl = form.querySelector(".form-status");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Isi pilihan layanan otomatis dari daftar layanan di halaman
  document.querySelectorAll(".service[data-service]").forEach((li) => {
    layanan.add(new Option(li.dataset.service, li.dataset.service));
  });

  // Tanggal datang tidak boleh sebelum hari ini
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  tanggal.min = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

  const setError = (el, message) => {
    const out = form.querySelector(`[data-error-for="${el.name}"]`);
    if (out) out.textContent = message || "";
    el.setAttribute("aria-invalid", message ? "true" : "false");
  };

  [nama, kendaraan, layanan].forEach((el) => {
    el.addEventListener("input", () => setError(el, ""));
    el.addEventListener("change", () => setError(el, ""));
  });

  const rules = [
    [nama, (v) => v.trim().length >= 2, "Isi nama kamu dulu ya."],
    [kendaraan, (v) => v.trim().length >= 2, "Isi jenis kendaraan dan tahunnya."],
    [layanan, (v) => v !== "", "Pilih layanan yang kamu butuhkan."],
  ];

  const validate = () => {
    let firstInvalid = null;
    rules.forEach(([el, isValid, message]) => {
      const ok = isValid(el.value);
      setError(el, ok ? "" : message);
      if (!ok && !firstInvalid) firstInvalid = el;
    });
    return firstInvalid;
  };

  const formatDate = (value) => {
    // value berformat YYYY-MM-DD; dibuat sebagai tanggal lokal agar tidak bergeser zona waktu
    const [y, m, d] = value.split("-").map(Number);
    return new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(y, m - 1, d));
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    statusEl.textContent = "";

    const invalid = validate();
    if (invalid) {
      invalid.focus();
      return;
    }

    const lines = [
      `Halo ${CONFIG.businessName}, saya mau booking servis.`,
      "",
      `Nama: ${nama.value.trim()}`,
      `Kendaraan: ${kendaraan.value.trim()}`,
      `Layanan: ${layanan.value}`,
    ];
    if (tanggal.value) lines.push(`Tanggal datang: ${formatDate(tanggal.value)}`);
    lines.push("", "Mohon info jadwal dan estimasi biayanya. Terima kasih.");

    const url = waLink(lines.join("\n"));
    window.open(url, "_blank", "noopener");

    // Cadangan kalau browser memblokir jendela baru
    statusEl.textContent = "Membuka WhatsApp... ";
    const fallback = document.createElement("a");
    fallback.href = url;
    fallback.target = "_blank";
    fallback.rel = "noopener";
    fallback.textContent = "Kalau belum terbuka, ketuk di sini.";
    statusEl.appendChild(fallback);
  });

  /* ---------- Tombol "Booking" di tiap layanan ---------- */
  document.querySelectorAll("[data-book]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const service = btn.closest(".service").dataset.service;
      layanan.value = service;
      setError(layanan, "");

      form.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });

      const next = [nama, kendaraan].find((el) => !el.value.trim()) || tanggal;
      next.focus({ preventScroll: true });
    });
  });
})();
