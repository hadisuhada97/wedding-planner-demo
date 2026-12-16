import { KONSEP_DEFS } from "@/data/constants";

export const KONSEP_GROUPS = [
  { key: "dasar", label: "Dasar acara", keys: ["adat", "tema", "warna", "waktu", "lokasi", "format"] },
  { key: "tampilan", label: "Busana & dekorasi", keys: ["busanaAkad", "busanaResepsi", "dekor", "dresscode"] },
  { key: "pelengkap", label: "Pelengkap", keys: ["katering", "hiburan", "undangan", "souvenir", "dokumentasi"] },
];

export const KONSEP_COLOR = { dasar: "lavender", tampilan: "rose", pelengkap: "sage" };
export const groupOf = (key) => KONSEP_GROUPS.find((g) => g.keys.includes(key))?.key || "dasar";

export const KONSEP_TIPS = {
  adat: "Diskusikan dengan kedua keluarga dulu; adat menentukan rangkaian acara, busana, dan seserahan.",
  tema: "Pilih satu tema utama supaya dekor, busana, dan undangan terasa senada.",
  warna: "Cukup 2–3 warna. Warna netral lebih mudah dipadukan dengan dekor gedung.",
  waktu: "Acara pagi–siang biasanya lebih hemat sewa gedung dibanding malam.",
  lokasi: "Outdoor butuh rencana cadangan hujan; gedung lebih aman tapi slot cepat penuh.",
  format: "Standing party muat lebih banyak tamu; round table lebih santai untuk tamu VIP.",
  busanaAkad: "Sesuaikan dengan aturan tempat akad (masjid/KUA) dan adat yang dipakai.",
  busanaResepsi: "Kalau ganti busana, sisihkan 20–30 menit di rundown.",
  katering: "Hitung porsi ±1,2× jumlah tamu hadir; gubukan menambah variasi tanpa banyak porsi utama.",
  dekor: "Bunga segar paling cantik di foto, artifisial lebih hemat dan tahan lama.",
  hiburan: "Pastikan sound system gedung mendukung jenis hiburan yang dipilih.",
  undangan: "Undangan digital hemat biaya; cetak tetap berguna untuk keluarga sepuh.",
  souvenir: "Pilih yang berguna dan ringan dibawa; pesan minimal 2 bulan sebelum hari-H.",
  dokumentasi: "Tanyakan durasi liputan dan lama pengerjaan album sejak awal.",
  dresscode: "Cantumkan dress code di undangan supaya foto bersama terlihat rapi.",
};

// konsep key -> budget/vendor category id
export const KONSEP_VENDOR = {
  lokasi: "venue", katering: "katering", dekor: "dekor", dokumentasi: "dokumentasi",
  busanaAkad: "baju", busanaResepsi: "baju", hiburan: "mc", undangan: "souvenir", souvenir: "souvenir",
};

export const PALETTES = {
  "Sage & krem": ["#9CAF88", "#E9E0CF", "#C9A55C"],
  "Dusty rose & emas": ["#C9A0A0", "#F3E3E1", "#C9A55C"],
  "Navy & putih": ["#1F3A5F", "#FFFFFF", "#B8C4D6"],
  Terracotta: ["#C0674A", "#E8C7B0", "#6B4A2E"],
  "Putih & hijau": ["#FFFFFF", "#7FA37A", "#3F5A42"],
};

export const buildKonsepText = (state) => {
  const { nameA, nameB } = state.profile;
  const lines = [`Konsep pernikahan ${nameA} & ${nameB}`, ""];
  KONSEP_GROUPS.forEach((g) => {
    lines.push(`*${g.label}*`);
    g.keys.forEach((k) => {
      const def = KONSEP_DEFS.find((d) => d.key === k);
      const v = state.konsep?.[k];
      lines.push(`• ${def.title}: ${v?.choice ? `${v.choice}${v.status === "diskusi" ? " (masih didiskusikan)" : ""}${v.note ? ` — ${v.note}` : ""}` : "belum ditentukan"}`);
    });
    lines.push("");
  });
  return lines.join("\n").trim();
};
