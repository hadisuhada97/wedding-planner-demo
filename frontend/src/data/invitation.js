import { addDays, toISO, uid } from "@/lib/format";

export const THEMES = {
  islami: {
    label: "Islami", cover: "/img/themes/islami.jpg", dark: true,
    bg: "#0E3A2D", card: "rgba(255,255,255,0.06)", line: "rgba(212,175,106,0.35)", ink: "#F6EBD0", sub: "#CDBF98", accent: "#D4AF6A", btnInk: "#0E3A2D",
    names: "font-serifc italic font-semibold", heading: "font-serifc font-semibold", panel: "",
  },
  mawar: {
    label: "Mawar", cover: "/img/themes/mawar.jpg", dark: false,
    bg: "#FBF3F1", card: "#FFFFFF", line: "#F0DCDA", ink: "#5A3A3C", sub: "#9A7A7C", accent: "#C27C86", btnInk: "#FFFFFF",
    names: "font-script", heading: "font-serifc font-semibold", panel: "",
  },
  modern: {
    label: "Modern", cover: "/img/themes/modern.jpg", dark: false,
    bg: "#F5EFE8", card: "#FFFFFF", line: "#E7DCD0", ink: "#3B2F2A", sub: "#8A7B70", accent: "#B5654A", btnInk: "#FFFFFF",
    names: "font-display font-semibold uppercase tracking-[0.12em]", heading: "font-display font-semibold", panel: "",
  },
  nusantara: {
    label: "Nusantara", cover: "/img/themes/nusantara.jpg", dark: true,
    bg: "#2B1B12", card: "rgba(255,255,255,0.05)", line: "rgba(201,160,80,0.35)", ink: "#F3E3C3", sub: "#C9B48E", accent: "#C9A050", btnInk: "#2B1B12",
    names: "font-serifc italic font-semibold", heading: "font-serifc font-semibold", panel: "bg-[#2B1B12]/80 backdrop-blur-[2px] rounded-[28px] px-6 py-7",
  },
  taman: {
    label: "Taman", cover: "/img/themes/taman.jpg", dark: false,
    bg: "#F4F6EF", card: "#FFFFFF", line: "#DCE5D6", ink: "#34463A", sub: "#7D8E80", accent: "#6E8F6A", btnInk: "#FFFFFF",
    names: "font-script", heading: "font-serifc font-semibold", panel: "",
  },
};

export const INVITE_STATUS = {
  belum: { label: "Belum dikirim", cls: "bg-[#F1ECE8] text-berdua-sub" },
  terkirim: { label: "Terkirim", cls: "bg-[#E3EBF3] text-[#3F5F7F]" },
  dibuka: { label: "Dibuka", cls: "bg-[#FBF3DC] text-[#705315]" },
  menjawab: { label: "Menjawab", cls: "bg-[#EBF4EC] text-[#2A5B32]" },
};

export const inviteStatus = (g) => {
  const i = g.invite || {};
  if (i.respondedAt) return "menjawab";
  if (i.openedAt) return "dibuka";
  if (i.sentAt) return "terkirim";
  return "belum";
};


export const cleanSlug = (v) => (v || "").toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
export const slugify = (a, b) => cleanSlug(`${a}-${b}`) || "undangan";

export const DEFAULT_WA =
  "Assalamu'alaikum / Salam sejahtera, {nama}.\n\nTanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di hari bahagia kami.\n\nDetail acara & konfirmasi kehadiran:\n{link}\n\nMerupakan suatu kehormatan bagi kami apabila berkenan hadir. Terima kasih.\n{pasangan}";

export const defaultInvitation = (profile, sample) => {
  const date = profile.weddingDate;
  const { nameA, nameB } = profile;
  return {
    theme: "islami",
    status: sample ? "terbit" : "draf",
    publishedAt: sample ? toISO(addDays(new Date(), -14)) : null,
    slug: slugify(nameA, nameB),
    fullA: sample ? "Andra Pratama, S.T." : nameA,
    parentsA: sample ? "Putra pertama Bapak Hendro Wibowo & Ibu Sri Lestari" : "",
    fullB: sample ? "Rina Maharani, S.Ds." : nameB,
    parentsB: sample ? "Putri kedua Bapak Asep Gunawan & Ibu Neneng Rohaeti" : "",
    opening: "Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan kami.",
    quote: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan dari jenismu sendiri, supaya kamu merasa tenteram kepadanya.",
    quoteSource: "QS. Ar-Rum: 21",
    waTemplate: DEFAULT_WA,
    sections: { countdown: true, story: true, wishes: true, gifts: true },
    events: [
      { id: uid(), name: "Akad Nikah", date, start: "08:00", end: "10:00", venue: sample ? "Graha Sakinah" : "", address: sample ? "Jl. Cihampelas No. 120, Bandung" : "" },
      { id: uid(), name: "Resepsi", date, start: "11:00", end: "14:00", venue: sample ? "Graha Sakinah — Ballroom" : "", address: sample ? "Jl. Cihampelas No. 120, Bandung" : "" },
    ],
    story: sample
      ? [
          { id: uid(), label: "2019", title: "Pertama bertemu", text: "Kenalan di kepanitiaan acara kampus, satu tim di divisi dekorasi." },
          { id: uid(), label: "2022", title: "Mulai serius", text: "Setelah lulus, kami sepakat menjalani hubungan dengan tujuan yang sama." },
          { id: uid(), label: "2025", title: "Lamaran", text: "Keluarga besar bertemu dan menyepakati tanggal pernikahan." },
        ]
      : [],
    gifts: sample
      ? [
          { id: uid(), provider: "BCA", number: "1234567890", holder: "Andra Pratama" },
          { id: uid(), provider: "GoPay", number: "081234567890", holder: "Rina Maharani" },
        ]
      : [],
  };
};

const SAMPLE_WISHES = [
  [0, "Barakallahu lakuma wa baraka 'alaikuma. Semoga menjadi keluarga sakinah, mawaddah, warahmah."],
  [1, "Selamat Rina & Andra! Lancar sampai hari-H ya, sehat-sehat semuanya."],
  [3, "Akhirnya! Ditunggu kabar bahagianya, insyaallah hadir bersama suami."],
  [6, "Selamat bro, semoga langgeng dan cepat dikaruniai momongan."],
];

// Adds a personal token + invitation tracking to guests; returns { guests, wishes }.
export const withInviteData = (guests, sample) => {
  const now = new Date();
  const out = guests.map((g, i) => {
    const answered = g.rsvp && g.rsvp !== "pending";
    const d = Math.min(i, 9);
    const invite = g.invite || (sample && (i < 10 || answered)
      ? {
          sentAt: addDays(now, -12 + d).toISOString(),
          openedAt: i < 8 || answered ? addDays(now, -11 + d).toISOString() : null,
          respondedAt: answered ? addDays(now, -10 + d).toISOString() : null,
        }
      : {});
    return { ...g, token: g.token || uid() + uid(), invite };
  });
  const wishes = sample
    ? SAMPLE_WISHES.filter(([i]) => out[i]).map(([i, text], n) => ({
        id: uid(), guestId: out[i].id, name: out[i].name, text, rsvp: out[i].rsvp, createdAt: addDays(now, -9 + n).toISOString(),
      }))
    : [];
  return { guests: out, wishes };
};
