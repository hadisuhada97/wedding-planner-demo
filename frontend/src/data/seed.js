import { CATEGORY_DEFS, TASK_TEMPLATES } from "@/data/constants";
import { addDays, parseISO, toISO, uid } from "@/lib/format";
import { defaultBerkas } from "@/data/berkas";
import { defaultInvitation, withInviteData } from "@/data/invitation";
import { defaultDeepTalk } from "@/data/deeptalk";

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


const sampleExtras = () => ({
  installments: [
    { id: uid(), name: "Cicilan gaun & rias", amount: 1.5e6, day: 14, categoryId: "baju", paidMonths: [] },
    { id: uid(), name: "Termin katering", amount: 4.5e6, day: 19, categoryId: "katering", paidMonths: [] },
  ],
  events: [
    { id: uid(), title: "Setor tabungan bulanan", date: toISO(addDays(new Date(), 3)), type: "tabungan", time: "19:00", location: "", note: "Transfer ke rekening bersama" },
    { id: uid(), title: "Survey dekorasi di Bloom & Co", date: toISO(addDays(new Date(), 6)), type: "vendor", time: "10:00", location: "Bloom & Co, Jl. Kemang Raya 21", note: "Bawa foto referensi pelaminan" },
    { id: uid(), title: "Lamaran keluarga besar", date: toISO(addDays(new Date(), 12)), type: "keluarga", time: "16:00", location: "Rumah keluarga Rina", note: "Seserahan sementara" },
    { id: uid(), title: "Test food di Dapur Nusantara", date: toISO(addDays(new Date(), 24)), type: "vendor", time: "13:00", location: "Dapur Nusantara, Bekasi", note: "" },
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
    ["Pak Hendra Wijaya", "A", "Kantor", 2, "pending"], ["Dewi Kartika", "B", "Kantor", 1, "pending"],
  ].map(([name, side, group, count, rsvp], i) => ({ id: uid(), name, side, group, count, rsvp, phone: i % 4 === 3 ? "" : `08${12 + (i % 3) * 10}${String(31415926 + i * 7919).slice(0, 8)}` })),
});

const RUNDOWN = [
  ["Persiapan", "05:00", 60, "Rias pengantin wanita", "MUA Rumah Kebaya Sekar", "Kamar rias"],
  ["Persiapan", "06:00", 30, "Rias pengantin pria", "MUA Rumah Kebaya Sekar", "Kamar rias"],
  ["Persiapan", "06:30", 45, "Foto & video persiapan", "Lensa Cerita Studio", "Kamar rias"],
  ["Akad", "07:30", 30, "Keluarga & tamu akad tiba", "Among tamu · Sepupu Dimas", "Lobby Graha Sakinah"],
  ["Akad", "08:00", 15, "Pembukaan & pembacaan ayat suci", "MC Bang Reza", "Ruang akad"],
  ["Akad", "08:15", 30, "Ijab kabul", "Penghulu KUA", "Ruang akad"],
  ["Akad", "08:45", 15, "Sungkeman kepada orang tua", "Keluarga inti", "Ruang akad"],
  ["Akad", "09:00", 30, "Foto keluarga akad", "Lensa Cerita Studio", "Pelaminan"],
  ["Resepsi", "10:30", 30, "Pengantin ganti busana resepsi", "MUA Rumah Kebaya Sekar", "Kamar rias"],
  ["Resepsi", "11:00", 15, "Kirab pengantin masuk", "WO & keluarga", "Ballroom"],
  ["Resepsi", "11:15", 15, "Sambutan keluarga & doa", "Om Bambang Santoso", "Panggung"],
  ["Resepsi", "11:30", 120, "Makan siang & salam-salaman", "Dapur Nusantara Catering", "Ballroom"],
  ["Resepsi", "13:30", 15, "Lempar bunga", "MC Bang Reza", "Panggung"],
  ["Resepsi", "13:45", 30, "Foto bersama tamu & sahabat", "Lensa Cerita Studio", "Pelaminan"],
  ["Resepsi", "14:15", 30, "Penutupan & tamu pulang", "MC Bang Reza", "Ballroom"],
];

export const defaultRundown = () =>
  RUNDOWN.map(([session, time, duration, title, pic, location]) => ({ id: uid(), session, time, duration, title, pic, location, note: "" }));

const SESERAHAN = [
  ["Seperangkat alat salat", "Ibadah", 450e3], ["Al-Qur'an & sajadah", "Ibadah", 250e3], ["Mukena", "Ibadah", 350e3],
  ["Kebaya / kain", "Busana", 1.2e6], ["Tas", "Busana", 650e3], ["Sepatu", "Busana", 550e3], ["Dompet", "Busana", 300e3],
  ["Parfum", "Kecantikan", 600e3], ["Skincare set", "Kecantikan", 750e3], ["Make up set", "Kecantikan", 700e3],
  ["Jam tangan", "Aksesori", 900e3], ["Perhiasan", "Aksesori", 1.5e6],
  ["Kue tradisional", "Makanan", 400e3], ["Buah-buahan", "Makanan", 300e3],
];
const HANTARAN = [
  ["Kemeja batik", "Busana", 450e3], ["Sarung & peci", "Ibadah", 300e3], ["Parfum pria", "Kecantikan", 500e3],
  ["Kue lapis legit", "Makanan", 350e3], ["Jajanan pasar", "Makanan", 250e3],
];
// sample: [kind, index, price, by, store]
const SAMPLE_BOUGHT = [
  ["seserahan", 0, 425e3, "A", "Toko Al-Hikmah"], ["seserahan", 1, 260e3, "A", "Gramedia"],
  ["seserahan", 4, 720e3, "B", "Shopee"], ["seserahan", 7, 580e3, "B", "Sociolla"], ["hantaran", 0, 400e3, "B", "Batik Keris"],
];

export const defaultSeserahan = (sample = false) => {
  const mk = (kind) => ([name, category, estimate], i) => {
    const b = sample && SAMPLE_BOUGHT.find((x) => x[0] === kind && x[1] === i);
    return {
      id: uid(), kind, name, category, estimate, note: "", qty: 1,
      bought: !!b, price: b ? b[2] : 0, by: b ? b[3] : "A", store: b ? b[4] : "",
      boughtDate: b ? toISO(addDays(new Date(), -10 - i * 6)) : null, packed: !!b && i === 0,
    };
  };
  return [...SESERAHAN.map(mk("seserahan")), ...(sample ? HANTARAN.map(mk("hantaran")) : [])];
};

export const defaultSeserahanBudget = (items, sample) =>
  sample ? 12e6 : Math.ceil(items.reduce((a, x) => a + (x.estimate || 0), 0) / 5e5) * 5e5;

export const defaultKonsep = (sample) =>
  sample
    ? {
        adat: { choice: "Sunda", note: "Akad pakai adat Sunda, resepsi nasional", status: "fix" },
        tema: { choice: "Garden party", note: "", status: "fix" },
        warna: { choice: "Sage & krem", note: "Aksen emas di pelaminan", status: "fix" },
        waktu: { choice: "Pagi (akad + resepsi siang)", note: "", status: "diskusi" },
        lokasi: { choice: "Outdoor taman", note: "Siapkan tenda cadangan kalau hujan", status: "diskusi" },
        katering: { choice: "Prasmanan + gubukan", note: "Gubukan sate & bakso", status: "fix" },
      }
    : {};

const U = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=75`;
const MOOD_SAMPLE = [
  ["dekor", "1738669469820-259d9c7189bb", "Meja tamu dengan lilin & bunga campur", true, "2 / 3"],
  ["dekor", "1750071021956-aab36f67f651", "Bunga gantung di langit-langit, cantik untuk foto", false, "2 / 3"],
  ["warna", "1774975433902-a79ace1d6fa5", "Nuansa krem & dusty pink untuk buket", true, "4 / 5"],
  ["lokasi", "1769812344081-92b3e2ac39c0", "Lorong bunga putih di taman terbuka", true, "3 / 4"],
  ["lokasi", "1696271026740-4c0c1a367f03", "Jalan masuk taman dengan hydrangea", false, "4 / 5"],
  ["busanaAkad", "1779619023694-be6bfdd18290", "Kebaya putih + siger Sunda untuk akad", true, "2 / 3"],
  ["katering", "1625224702752-60f72390a588", "Meja dessert & kue 3 tingkat", false, "3 / 4"],
  ["undangan", "1758825178518-ca48833a6c57", "Undangan cetak warna netral + pita", false, "4 / 3"],
];
export const defaultMoodboard = (sample) =>
  sample
    ? MOOD_SAMPLE.map(([konsepKey, id, caption, fav, ratio], i) => ({ id: uid(), konsepKey, src: U(id), caption, fav, ratio, createdAt: toISO(addDays(new Date(), -i * 4)) }))
    : [];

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
  const seserahan = defaultSeserahan(sample);
  return {
    mode, profile, categories,
    transactions: sample ? sampleTransactions() : initial,
    tasks: buildTasks(wedding, monthsLeft, sample),
    seserahan,
    seserahanBudget: defaultSeserahanBudget(seserahan, sample),
    konsep: defaultKonsep(sample),
    moodboard: defaultMoodboard(sample),
    berkas: defaultBerkas(sample),
    deeptalk: defaultDeepTalk(sample),
    rundown: defaultRundown(),
    ...extras,
    ...withInviteData(extras.guests, sample),
    invitation: defaultInvitation(profile, sample),
  };
}
