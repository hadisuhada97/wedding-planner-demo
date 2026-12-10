import { CATEGORY_DEFS, TASK_TEMPLATES } from "@/data/constants";
import { addDays, parseISO, toISO, uid } from "@/lib/format";

const monthsAgo = (k, day) => {
  const t = new Date();
  const d = k === 0 ? Math.min(day, t.getDate()) : day;
  return toISO(new Date(t.getFullYear(), t.getMonth() - k, d));
};

const SAMPLE_TX = [
  [0, 9, "save", "dekor", 2e6, "B"], [0, 7, "save", "katering", 4e6, "A"],
  [1, 25, "pay", "baju", 2e6, "A"], [1, 20, "pay", "dekor", 3e6, "B"],
  [1, 15, "save", "baju", 2e6, "B"], [1, 10, "save", "katering", 3e6, "A"],
  [2, 26, "save", "dekor", 2.5e6, "B"], [2, 23, "save", "venue", 5e6, "A"],
  [2, 11, "pay", "dokumentasi", 3e6, "A"], [2, 1, "save", "dokumentasi", 3e6, "B"],
  [3, 11, "save", "katering", 3e6, "A"], [3, 6, "pay", "venue", 9e6, "A"],
  [3, 1, "save", "baju", 1.5e6, "B"], [4, 24, "save", "venue", 5e6, "A"],
  [4, 12, "save", "katering", 3e6, "B"], [4, 5, "save", "dekor", 2.5e6, "B"],
  [5, 20, "save", "venue", 5e6, "A"], [5, 10, "save", "dokumentasi", 3e6, "A"],
];

const PAY_NOTES = { baju: "DP Rumah Kebaya Sekar", dekor: "DP Bloom & Co", dokumentasi: "DP Lensa Cerita Studio", venue: "DP Graha Sakinah" };

const sampleTransactions = () =>
  SAMPLE_TX.map(([k, day, type, categoryId, amount, by]) => ({
    id: uid(), type, categoryId, amount, by, date: monthsAgo(k, day), method: "Transfer",
    note: type === "pay" ? PAY_NOTES[categoryId] : "",
  }));

const nextDay = (day) => {
  const t = new Date();
  const d = new Date(t.getFullYear(), t.getMonth(), day);
  return toISO(d < new Date(t.getFullYear(), t.getMonth(), t.getDate()) ? new Date(t.getFullYear(), t.getMonth() + 1, day) : d);
};

const sampleExtras = () => ({
  installments: [
    { id: uid(), name: "Cicilan gaun & rias", amount: 1.5e6, day: 14, categoryId: "baju", paidMonths: [] },
    { id: uid(), name: "Termin katering", amount: 4.5e6, day: 19, categoryId: "katering", paidMonths: [] },
  ],
  events: [
    { id: uid(), title: "Setor tabungan bulanan", date: toISO(addDays(new Date(), 3)), type: "tabungan" },
    { id: uid(), title: "Bayar cicilan · Cicilan gaun & rias", date: nextDay(14), type: "cicilan" },
    { id: uid(), title: "Survey dekorasi di Bloom & Co", date: toISO(addDays(new Date(), 6)), type: "vendor" },
    { id: uid(), title: "Test food di Dapur Nusantara", date: toISO(addDays(new Date(), 24)), type: "vendor" },
  ],
  vendors: [
    ["Graha Sakinah", "venue", 32e6, 9e6, "dipilih", "0812-3456-7781", "Kapasitas 500, termasuk AC & parkir"],
    ["Balai Kartini Ballroom", "venue", 45e6, 0, "kandidat", "021-5250-1234", "Kapasitas 800, lokasi strategis"],
    ["Gedung Serbaguna Al-Ikhlas", "venue", 28e6, 0, "kandidat", "0813-2211-0098", "Tanpa AC, parkir terbatas"],
    ["Dapur Nusantara Catering", "katering", 41e6, 0, "dipilih", "0811-9090-221", "400 pax, prasmanan + 3 gubukan"],
    ["Ibu Nunung Catering", "katering", 38e6, 0, "kandidat", "0857-1122-3344", "400 pax, menu rumahan"],
    ["Rasa Sayange Catering", "katering", 44e6, 0, "kandidat", "0812-8877-6655", "Termasuk dessert corner"],
    ["Bloom & Co Dekorasi", "dekor", 18e6, 3e6, "dipilih", "0819-4455-6677", "Pelaminan + bunga segar"],
    ["Kembang Setaman Decor", "dekor", 15e6, 0, "kandidat", "0821-3344-5566", "Bunga artifisial"],
    ["Lensa Cerita Studio", "dokumentasi", 9e6, 3e6, "dipilih", "0813-7788-9900", "Foto + video highlight"],
    ["Abadi Frame", "dokumentasi", 7.5e6, 0, "kandidat", "0852-6677-8899", "Foto saja, 2 fotografer"],
    ["Rumah Kebaya Sekar", "baju", 9e6, 2e6, "dipilih", "0815-2233-4455", "Kebaya akad + resepsi, rias 2x"],
    ["MC Bang Reza", "mc", 3.5e6, 0, "kandidat", "0812-0011-2233", "MC 2 bahasa"],
    ["Kak Laras MC & Akustik", "mc", 4.5e6, 0, "kandidat", "0878-5566-7788", "MC + band akustik 3 orang"],
  ].map(([name, categoryId, price, paid, status, contact, note]) => ({ id: uid(), name, categoryId, price, paid, status, contact, note })),
  guests: [
    ["Bapak H. Sutrisno", "A", "Keluarga", 2, "hadir"], ["Ibu Wulandari", "B", "Keluarga", 2, "hadir"],
    ["Dimas Prasetyo", "A", "Teman", 1, "pending"], ["Siti Nurhaliza", "B", "Teman", 2, "hadir"],
    ["Keluarga Pak RT Joko", "A", "Tetangga", 4, "tidak"], ["Anisa Rahma", "B", "Kantor", 1, "pending"],
    ["Rizky Firmansyah", "A", "Kantor", 2, "hadir"], ["Tante Yuyun", "B", "Keluarga", 3, "pending"],
    ["Om Bambang Santoso", "A", "Keluarga", 3, "hadir"], ["Putri Ayu Lestari", "B", "Teman", 1, "hadir"],
    ["Fajar Nugroho", "A", "Teman", 2, "hadir"], ["Bu Endang (Tetangga)", "B", "Tetangga", 2, "hadir"],
    ["Pak Hendra Wijaya", "A", "Kantor", 2, "tidak"], ["Dewi Kartika", "B", "Kantor", 1, "hadir"],
  ].map(([name, side, group, count, rsvp]) => ({ id: uid(), name, side, group, count, rsvp, phone: "" })),
});

const SESERAHAN = ["Seperangkat alat salat", "Al-Qur'an", "Kebaya", "Tas", "Sepatu", "Parfum", "Skincare set", "Make up set", "Jam tangan", "Perhiasan", "Kue tradisional", "Buah-buahan", "Mukena", "Dompet"];

const buildTasks = (wedding, monthsLeft, sample) => {
  const factor = Math.min(1, monthsLeft / 12);
  return TASK_TEMPLATES.map((t) => ({
    id: uid(), title: t.title, stage: t.stage, icon: t.icon, m: Math.round(t.m * factor * 10) / 10,
    due: toISO(addDays(wedding, -Math.round(t.m * factor * 30.44))),
    done: sample ? !!t.done : false,
  }));
};

export function buildState({ mode, profile: input }) {
  const sample = mode === "sample";
  const today = new Date();
  const profile = sample
    ? { nameA: "Andra", nameB: "Rina", weddingDate: toISO(addDays(today, 365)), startDate: monthsAgo(5, 1), shareA: 57, scale: "besar", guests: 400, budget: 150e6 }
    : { ...input, startDate: toISO(today) };
  profile.hashtag = `#${profile.nameA}${profile.nameB}Forever`.replace(/\s+/g, "");
  profile.photo = "/img/couple.jpg";
  const wedding = parseISO(profile.weddingDate);
  const monthsLeft = Math.max(1, Math.round((wedding - today) / (30.44 * 864e5)));
  const categories = CATEGORY_DEFS.map((c) => ({
    id: c.key, name: c.name, icon: c.icon, color: c.color,
    budget: Math.round((profile.budget * c.w) / 150 / 1e5) * 1e5,
  }));
  const extras = sample ? sampleExtras() : { installments: [], events: [{ id: uid(), title: "Setor tabungan bulanan", date: toISO(addDays(today, 7)), type: "tabungan" }], vendors: [], guests: [] };
  const initial = !sample && input.initialSaving > 0
    ? [{ id: uid(), type: "save", categoryId: "venue", amount: input.initialSaving, by: "A", date: toISO(today), method: "Transfer", note: "Tabungan awal" }]
    : [];
  return {
    mode, profile, categories,
    transactions: sample ? sampleTransactions() : initial,
    tasks: buildTasks(wedding, monthsLeft, sample),
    seserahan: SESERAHAN.map((name) => ({ id: uid(), name, bought: false })),
    konsepDone: sample ? 1 : 0,
    invitationStatus: "Draf",
    ...extras,
  };
}
