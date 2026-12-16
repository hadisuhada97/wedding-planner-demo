import { addDays, toISO } from "@/lib/format";

export const DT_TOPICS = {
  keuangan: { label: "Keuangan", color: "gold", follow: "Coba sepakati satu kebiasaan uang kecil yang mau kalian mulai bulan ini." },
  keluarga: { label: "Keluarga", color: "rose", follow: "Ceritakan satu kenangan keluarga yang membentuk jawabanmu." },
  masaDepan: { label: "Masa depan", color: "blue", follow: "Tuliskan satu langkah kecil yang bisa kalian mulai tahun ini." },
  komunikasi: { label: "Komunikasi", color: "lavender", follow: "Praktikkan: ulangi jawaban pasanganmu dengan kata-katamu sendiri." },
  keseharian: { label: "Keseharian", color: "sage", follow: "Pilih satu kebiasaan yang mau kalian coba bersama minggu ini." },
  nilai: { label: "Nilai & iman", color: "sage", follow: "Bahas bagaimana nilai ini akan terlihat di rumah tangga kalian." },
  romantis: { label: "Romantis", color: "rose", follow: "Rencanakan satu kencan kecil yang terinspirasi dari jawaban ini." },
  anak: { label: "Anak & parenting", color: "gold", follow: "Bahas apa yang ingin kalian teruskan dan ubah dari pola asuh orang tua." },
};

const Q = {
  keuangan: [
    "Bagaimana keluargamu dulu membicarakan uang, dan apa yang ingin kamu tiru atau hindari?",
    "Kalau dapat rezeki tak terduga Rp 10 juta, apa yang akan kamu lakukan?",
    "Menurutmu, berapa persen penghasilan yang ideal untuk ditabung setiap bulan?",
    "Apakah kita perlu rekening bersama, terpisah, atau keduanya? Kenapa?",
    "Pengeluaran apa yang menurutmu layak walau mahal?",
    "Bagaimana sikapmu soal membantu keuangan orang tua atau saudara?",
    "Apa target keuangan terbesarmu dalam 5 tahun ke depan?",
  ],
  keluarga: [
    "Tradisi keluarga apa yang ingin kamu bawa ke keluarga kita?",
    "Seberapa sering idealnya kita berkunjung ke keluarga masing-masing?",
    "Bagaimana sebaiknya kita bersikap kalau ada perbedaan pendapat dengan orang tua?",
    "Siapa anggota keluarga yang paling memengaruhi dirimu, dan kenapa?",
    "Bagaimana kita merayakan Lebaran/hari raya: bergantian atau bersama?",
    "Apa yang paling kamu kagumi dari pernikahan orang tuamu?",
  ],
  masaDepan: [
    "Di mana kamu membayangkan kita tinggal 10 tahun lagi?",
    "Apa satu mimpi yang belum pernah kamu ceritakan ke siapa pun?",
    "Kalau salah satu dari kita dapat tawaran kerja di kota lain, bagaimana kita memutuskan?",
    "Seperti apa hari Minggu ideal kita setelah menikah?",
    "Apa yang ingin kamu capai sebelum usia 40?",
    "Rumah impianmu seperti apa: kecil dan dekat kota, atau luas di pinggiran?",
  ],
  komunikasi: [
    "Saat sedang kesal, kamu lebih butuh ditemani atau diberi ruang?",
    "Apa cara terbaik untuk meminta maaf kepadamu?",
    "Hal kecil apa yang membuatmu merasa benar-benar didengarkan?",
    "Topik apa yang paling sulit kamu bicarakan denganku?",
    "Bagaimana kita sebaiknya menyelesaikan pertengkaran sebelum tidur?",
    "Kalimat apa yang paling ingin kamu dengar saat hari sedang berat?",
    "Kapan terakhir kali kamu merasa aku tidak memahamimu?",
  ],
  keseharian: [
    "Pembagian pekerjaan rumah seperti apa yang menurutmu adil?",
    "Kamu tipe pagi atau malam, dan bagaimana kita menyesuaikannya?",
    "Kebiasaan kecilmu apa yang mungkin akan membuatku kaget setelah tinggal bersama?",
    "Berapa banyak waktu sendiri yang kamu butuhkan dalam seminggu?",
    "Masakan apa yang ingin kamu pelajari untuk keluarga kita?",
    "Bagaimana aturan kita soal HP saat makan atau sebelum tidur?",
  ],
  nilai: [
    "Nilai apa yang paling ingin kamu jaga dalam rumah tangga kita?",
    "Bagaimana kita ingin bertumbuh dalam ibadah atau spiritualitas bersama?",
    "Apa arti kesetiaan menurutmu, di luar hal yang sudah jelas?",
    "Kegiatan sosial atau kebaikan apa yang ingin kita lakukan bersama?",
    "Kapan kamu merasa paling bersyukur dalam hidup?",
    "Apa batasan yang tidak boleh dilanggar dalam pernikahan menurutmu?",
  ],
  romantis: [
    "Momen kapan kamu yakin ingin menikah denganku?",
    "Apa kencan kita yang paling berkesan, dan kenapa?",
    "Bahasa cinta apa yang paling membuatmu merasa disayang?",
    "Tempat mana yang ingin kamu datangi berdua suatu hari nanti?",
    "Lagu apa yang mengingatkanmu padaku?",
    "Apa satu hal kecil yang selalu membuatmu tersenyum tentangku?",
    "Bagaimana kita merayakan anniversary setiap tahun?",
  ],
  anak: [
    "Apakah kamu ingin punya anak, dan kapan waktu yang terasa tepat?",
    "Nilai apa yang paling ingin kita tanamkan pada anak?",
    "Bagaimana pandanganmu soal pembagian peran mengasuh anak?",
    "Pola asuh orang tuamu yang mana yang ingin kamu ulangi?",
    "Bagaimana pendapatmu soal pendidikan anak: negeri, swasta, atau berbasis agama?",
  ],
};

// Interleave topics so consecutive days differ.
export const DT_QUESTIONS = (() => {
  const keys = Object.keys(Q);
  const out = [];
  const max = Math.max(...keys.map((k) => Q[k].length));
  for (let i = 0; i < max; i += 1) keys.forEach((k) => { if (Q[k][i]) out.push({ id: `${k}-${i}`, topic: k, q: Q[k][i] }); });
  return out;
})();

export const DT_REACTIONS = ["❤️", "🥹", "😂", "🤔", "🙏"];

export const defaultDeepTalk = (sample) => {
  const today = new Date();
  const startedAt = toISO(addDays(today, sample ? -6 : 0));
  if (!sample) return { startedAt, me: "A", answers: {} };
  const ago = (n) => toISO(addDays(today, -n));
  const at = (n, h) => { const d = addDays(today, -n); d.setHours(h, 12, 0, 0); return d.toISOString(); };
  const qid = (n) => DT_QUESTIONS[(6 - n) % DT_QUESTIONS.length].id;
  return {
    startedAt,
    me: "B",
    answers: {
      [ago(6)]: { qid: qid(6), A: { text: "Kami jarang membahas uang terang-terangan. Aku ingin kita lebih terbuka, misalnya cek keuangan tiap awal bulan.", at: at(6, 20) }, B: { text: "Ibu yang mengatur semuanya. Aku mau kita berdua sama-sama tahu kondisi keuangan.", at: at(6, 21) }, reactions: { A: "❤️", B: "🙏" } },
      [ago(5)]: { qid: qid(5), A: { text: "Makan bersama tiap Minggu sore dengan keluarga besar.", at: at(5, 19) }, B: { text: "Masak opor bareng sebelum Lebaran, itu momen favoritku.", at: at(5, 22) }, reactions: { B: "🥹" } },
      [ago(4)]: { qid: qid(4), A: { text: "Masih di Bandung, rumah kecil dengan halaman buat berkebun.", at: at(4, 21) }, B: { text: "Bandung juga! Tapi aku mau ada ruang kerja kecil buat desain.", at: at(4, 21) }, reactions: { A: "😂", B: "❤️" } },
      [ago(3)]: { qid: qid(3), A: { text: "Diberi ruang dulu sebentar, lalu ditemani ngobrol.", at: at(3, 22) } },
      [ago(2)]: { qid: qid(2), A: { text: "Bergantian: aku masak, kamu cuci piring, sisanya kita jadwalkan.", at: at(2, 20) }, B: { text: "Setuju, asal setrika jangan aku terus ya 😄", at: at(2, 20) }, reactions: { A: "😂" } },
      [ago(1)]: { qid: qid(1), A: { text: "Kejujuran, sekecil apa pun.", at: at(1, 21) }, B: { text: "Saling menghargai, terutama saat berbeda pendapat.", at: at(1, 22) } },
      [ago(0)]: { qid: qid(0), A: { text: "Waktu kamu menemaniku di rumah sakit saat ayah dirawat. Di situ aku tahu.", at: at(0, 7) } },
    },
  };
};
