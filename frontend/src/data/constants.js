export const STAGES = [
  { key: "mulai", label: "Mulai", title: "Tahap Mulai", focus: "Tetapkan target & mulai menabung.", kalian: "Tentukan tanggal, skala pernikahan, dan prioritas.", berdua: "Berdua mengusulkan budget per pos dan menghitung tabungan yang dibagi adil.", hasil: "Tahu target dan berapa yang perlu disisihkan." },
  { key: "konsep", label: "Konsep", title: "Tahap Konsep", focus: "Susun konsep, kumpulkan kandidat vendor.", kalian: "Pilih konsep dan simpan kandidat venue, katering, dan dekor.", berdua: "15 kategori konsep dengan saran; vendor paket punya tab sendiri.", hasil: "Pilihan vendor terkumpul rapi, tidak tercecer di chat." },
  { key: "harga", label: "Harga", title: "Tahap Banding Harga", focus: "Bandingkan harga hasil survei, lalu bayar uang muka (DP).", kalian: "Survei vendor, pilih yang cocok, lalu bayar uang muka (DP).", berdua: "Harga hasil survei dibandingkan dalam satu layar; pembayaran masuk budget.", hasil: "Keputusan lebih yakin, pembayaran tercatat." },
  { key: "tamu", label: "Tamu", title: "Tahap Tamu & Seserahan", focus: "Daftar tamu, undangan, seserahan & hantaran.", kalian: "Susun daftar tamu dan seserahan, lalu kirim undangan.", berdua: "Tamu dipisah per pihak, undangan online dengan RSVP, seserahan tercatat lengkap dengan biayanya.", hasil: "Jumlah tamu dan biayanya jelas." },
  { key: "detail", label: "Detail", title: "Tahap Detail", focus: "Mood board & rundown hari-H.", kalian: "Kumpulkan inspirasi dan susun rundown acara.", berdua: "Rundown menit demi menit yang bisa dibagikan ke keluarga dan vendor.", hasil: "Semua pihak tahu jadwal hari-H." },
  { key: "final", label: "Final", title: "Tahap Final", focus: "Pelunasan & checklist terakhir.", kalian: "Lunasi vendor dan selesaikan tugas terakhir.", berdua: "Sisa tagihan dan tugas yang mendekati jadwal dipantau; yang terlewat ditandai.", hasil: "Tidak ada yang tertinggal." },
  { key: "harih", label: "Hari-H", title: "Hari-H", focus: "Tinggal dijalani bersama.", kalian: "Jalani harinya bersama.", berdua: "Rundown di tangan, urusan uang sudah beres.", hasil: "Hari bahagia kalian berjalan tenang." },
];

export const COLORS = {
  rose: { bg: "#F3E3E1", fg: "#8C4A4D" },
  sage: { bg: "#E4ECE2", fg: "#4F6B52" },
  gold: { bg: "#F4ECD4", fg: "#8B7A2E" },
  blue: { bg: "#E3EBF3", fg: "#3F5F7F" },
  lavender: { bg: "#ECE5F1", fg: "#6B5585" },
};

export const CATEGORY_DEFS = [
  { key: "venue", name: "Venue & Gedung", icon: "venue", color: "rose", w: 32 },
  { key: "katering", name: "Katering", icon: "utensils", color: "sage", w: 41 },
  { key: "dekor", name: "Dekorasi & Bunga", icon: "flower", color: "gold", w: 18 },
  { key: "dokumentasi", name: "Dokumentasi", icon: "camera", color: "blue", w: 9 },
  { key: "baju", name: "Baju & Rias", icon: "shirt", color: "lavender", w: 9 },
  { key: "wo", name: "Wedding Organizer", icon: "clipboard", color: "rose", w: 6 },
  { key: "pajak", name: "Pajak & Service Charge", icon: "receipt", color: "gold", w: 8 },
  { key: "mc", name: "MC & Hiburan", icon: "mic", color: "lavender", w: 4 },
  { key: "tenda", name: "Tenda, Kursi & Sound System", icon: "tent", color: "sage", w: 3 },
  { key: "souvenir", name: "Souvenir & Undangan", icon: "gift", color: "rose", w: 3 },
  { key: "mahar", name: "Mahar & Cincin Kawin", icon: "gem", color: "gold", w: 3 },
  { key: "transport", name: "Transportasi & Akomodasi", icon: "car", color: "blue", w: 3 },
  { key: "dokumen", name: "Dokumen & Administrasi Nikah", icon: "file", color: "sage", w: 1 },
  { key: "bulanmadu", name: "Bulan Madu", icon: "plane", color: "blue", w: 4 },
  { key: "cadangan", name: "Dana Cadangan (Tak Terduga)", icon: "shield", color: "lavender", w: 6 },
];

export const TASK_TEMPLATES = [
  { title: "Diskusi & sepakati budget dengan kedua keluarga", m: 12, stage: 0, icon: "wallet", done: true },
  { title: "Buat perkiraan daftar tamu", m: 11, stage: 0, icon: "users" },
  { title: "Survey & booking venue", m: 11.5, stage: 1, icon: "venue", done: true },
  { title: "Tentukan tema & konsep", m: 9, stage: 1, icon: "sparkles" },
  { title: "Kunci vendor katering", m: 10.8, stage: 2, icon: "utensils", done: true },
  { title: "Cicip & bandingkan 3 kandidat katering", m: 10.5, stage: 2, icon: "utensils" },
  { title: "Booking foto & videografer", m: 9, stage: 2, icon: "camera" },
  { title: "Pesan dekorasi & bunga", m: 8.5, stage: 2, icon: "flower" },
  { title: "Mulai jahit / sewa baju pengantin", m: 6, stage: 4, icon: "shirt" },
  { title: "Susun daftar seserahan & hantaran", m: 5, stage: 3, icon: "gift" },
  { title: "Urus dokumen KUA / catatan sipil", m: 5, stage: 5, icon: "file" },
  { title: "Buat mood board inspirasi", m: 4, stage: 4, icon: "image" },
  { title: "Finalisasi daftar tamu", m: 3, stage: 3, icon: "users" },
  { title: "Sebar undangan online", m: 2, stage: 3, icon: "mail" },
  { title: "Susun rundown hari-H", m: 1.5, stage: 4, icon: "list" },
  { title: "Pelunasan semua vendor", m: 1, stage: 5, icon: "handshake" },
];

export const SCALES = [
  { key: "intim", label: "Intim", desc: "Hingga 100 tamu", guests: 80, budget: 60e6 },
  { key: "sedang", label: "Sedang", desc: "100–300 tamu", guests: 250, budget: 120e6 },
  { key: "besar", label: "Besar", desc: "300–500 tamu", guests: 400, budget: 150e6 },
  { key: "megah", label: "Megah", desc: "Lebih dari 500 tamu", guests: 700, budget: 250e6 },
];

export const WEEK_LABELS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
export const METHODS = ["Transfer", "Tunai", "E-wallet", "Emas"];
export const STORAGE_KEY = "berdua-demo-v1";

export const EVENT_TYPES = {
  tabungan: { label: "Tabungan", color: "#6E8B6B" },
  cicilan: { label: "Cicilan", color: "#B0912F" },
  vendor: { label: "Vendor", color: "#3F5F7F" },
  keluarga: { label: "Keluarga", color: "#6B5585" },
  tugas: { label: "Tenggat tugas", color: "#A86B6B" },
  harih: { label: "Hari-H", color: "#8C4A4D" },
  lainnya: { label: "Lainnya", color: "#7A6D68" },
};

export const RUNDOWN_SESSIONS = ["Persiapan", "Akad", "Resepsi"];

export const SESERAHAN_GROUPS = ["Ibadah", "Busana", "Kecantikan", "Aksesori", "Makanan", "Lainnya"];

export const KONSEP_DEFS = [
  { key: "adat", title: "Adat & budaya", icon: "landmark", options: ["Jawa", "Sunda", "Minang", "Batak", "Bugis", "Betawi", "Nasional modern"] },
  { key: "tema", title: "Tema & gaya", icon: "sparkles", options: ["Rustic", "Klasik elegan", "Modern minimalis", "Garden party", "Bohemian", "Tradisional"] },
  { key: "warna", title: "Palet warna", icon: "palette", options: ["Sage & krem", "Dusty rose & emas", "Navy & putih", "Terracotta", "Putih & hijau"] },
  { key: "waktu", title: "Waktu acara", icon: "sun", options: ["Pagi (akad + resepsi siang)", "Siang", "Sore", "Malam"] },
  { key: "lokasi", title: "Jenis lokasi", icon: "venue", options: ["Gedung / ballroom", "Outdoor taman", "Rumah", "Masjid + gedung", "Hotel"] },
  { key: "format", title: "Format resepsi", icon: "users", options: ["Standing party", "Duduk (round table)", "Semi standing"] },
  { key: "busanaAkad", title: "Busana akad", icon: "shirt", options: ["Kebaya putih", "Adat lengkap", "Gaun syar'i", "Jas & beskap"] },
  { key: "busanaResepsi", title: "Busana resepsi", icon: "shirt", options: ["Adat", "Gaun internasional", "Kebaya modern"] },
  { key: "katering", title: "Gaya katering", icon: "utensils", options: ["Prasmanan", "Gubukan", "Prasmanan + gubukan", "Nasi kotak"] },
  { key: "dekor", title: "Dekorasi pelaminan", icon: "flower", options: ["Bunga segar", "Bunga artifisial", "Minimalis kayu", "Adat"] },
  { key: "hiburan", title: "Hiburan", icon: "music", options: ["Band akustik", "Organ tunggal", "Gamelan / tradisional", "Playlist DJ"] },
  { key: "undangan", title: "Undangan", icon: "mail", options: ["Undangan digital", "Cetak + digital", "Cetak premium"] },
  { key: "souvenir", title: "Souvenir", icon: "gift", options: ["Tanaman kecil", "Barang guna (tumbler, handuk)", "Makanan", "Donasi atas nama tamu"] },
  { key: "dokumentasi", title: "Dokumentasi", icon: "camera", options: ["Foto saja", "Foto + video highlight", "Foto + video + drone", "Live streaming"] },
  { key: "dresscode", title: "Dress code tamu", icon: "tag", options: ["Bebas rapi", "Warna senada", "Batik", "Adat"] },
];

export const SESERAHAN_KINDS = {
  seserahan: { label: "Seserahan", desc: "Dibawa pihak pria untuk calon pengantin wanita" },
  hantaran: { label: "Hantaran balasan", desc: "Balasan dari pihak wanita untuk pihak pria" },
};

export const SESERAHAN_IDEAS = {
  seserahan: [
    ["Seperangkat alat salat", "Ibadah", 450e3], ["Al-Qur'an & sajadah", "Ibadah", 250e3], ["Mukena", "Ibadah", 350e3], ["Tasbih", "Ibadah", 100e3],
    ["Kebaya / kain", "Busana", 1.2e6], ["Tas", "Busana", 650e3], ["Sepatu", "Busana", 550e3], ["Dompet", "Busana", 300e3], ["Lingerie & pakaian dalam", "Busana", 400e3], ["Hijab / kerudung", "Busana", 250e3],
    ["Parfum", "Kecantikan", 600e3], ["Skincare set", "Kecantikan", 750e3], ["Make up set", "Kecantikan", 700e3], ["Perlengkapan mandi", "Kecantikan", 200e3],
    ["Jam tangan", "Aksesori", 900e3], ["Perhiasan", "Aksesori", 1.5e6], ["Cincin kawin", "Aksesori", 3e6],
    ["Kue tradisional", "Makanan", 400e3], ["Buah-buahan", "Makanan", 300e3], ["Cokelat", "Makanan", 200e3], ["Sirih pinang", "Lainnya", 150e3],
  ],
  hantaran: [
    ["Kemeja batik", "Busana", 450e3], ["Sarung & peci", "Ibadah", 300e3], ["Sajadah pria", "Ibadah", 200e3], ["Sepatu pria", "Busana", 600e3], ["Ikat pinggang", "Aksesori", 250e3],
    ["Parfum pria", "Kecantikan", 500e3], ["Perlengkapan cukur", "Kecantikan", 200e3], ["Jam tangan pria", "Aksesori", 900e3],
    ["Kue lapis legit", "Makanan", 350e3], ["Jajanan pasar", "Makanan", 250e3], ["Dodol / wajik", "Makanan", 200e3], ["Buah-buahan", "Makanan", 300e3],
  ],
};
