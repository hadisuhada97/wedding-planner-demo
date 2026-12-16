// Persyaratan berkas nikah per agama (ringkasan umum; bisa berbeda per daerah).
// who: "both" = masing-masing calon punya sendiri, "joint" = satu untuk berdua.
// cond: hanya tampil jika situasi tersebut diaktifkan.

export const BERKAS_GROUPS = [
  { key: "pribadi", label: "Dokumen pribadi" },
  { key: "instansi", label: "Dari kelurahan & instansi" },
  { key: "agama", label: "Lembaga agama" },
  { key: "daftar", label: "Pendaftaran & hari-H" },
];

export const BERKAS_FLAGS = [
  { key: "domisili", label: "Nikah di luar domisili KTP" },
  { key: "luarKua", label: "Akad di luar KUA / di luar jam kerja (Islam)" },
  { key: "muda", label: "Salah satu berusia di bawah 21 tahun" },
  { key: "cerai", label: "Pernah menikah (duda/janda)" },
  { key: "aparat", label: "Anggota TNI/Polri" },
  { key: "wna", label: "Salah satu WNA" },
];

const PRIBADI = [
  { id: "ktp", title: "Fotokopi KTP", desc: "2 lembar, masih berlaku", where: "Pribadi", who: "both", group: "pribadi" },
  { id: "kk", title: "Fotokopi Kartu Keluarga", desc: "2 lembar, data terbaru", where: "Pribadi", who: "both", group: "pribadi" },
  { id: "akta", title: "Fotokopi akta kelahiran", desc: "Legalisir jika diminta", where: "Pribadi", who: "both", group: "pribadi" },
];

const CONDITIONAL = [
  { id: "izin-ortu", title: "Surat izin orang tua", desc: "Wajib bagi calon yang berusia di bawah 21 tahun", where: "Orang tua / kelurahan", who: "both", group: "instansi", cond: "muda" },
  { id: "akta-cerai", title: "Akta cerai / surat kematian pasangan", desc: "Asli dan fotokopi", where: "Pengadilan / Dukcapil", who: "both", group: "instansi", cond: "cerai" },
  { id: "izin-atasan", title: "Surat izin komandan/atasan", desc: "Untuk anggota TNI/Polri", where: "Kesatuan", who: "both", group: "instansi", cond: "aparat" },
  { id: "paspor-cni", title: "Paspor & surat izin kedutaan (CNI)", desc: "Certificate of No Impediment, diterjemahkan tersumpah", where: "Kedutaan", who: "both", group: "instansi", cond: "wna" },
];

const DUKCAPIL = [
  { id: "belum-nikah", title: "Surat keterangan belum menikah", desc: "Pengantar RT/RW lalu ke kelurahan", where: "Kelurahan", who: "both", group: "instansi" },
  { id: "pengantar-domisili", title: "Surat pengantar dari kelurahan asal", desc: "Jika pencatatan di luar domisili", where: "Kelurahan", who: "both", group: "instansi", cond: "domisili" },
  { id: "foto-berdampingan", title: "Pas foto berdampingan 4×6", desc: "5 lembar, latar sesuai ketentuan Dukcapil", where: "Studio foto", who: "joint", group: "pribadi" },
  { id: "f212", title: "Formulir pencatatan perkawinan (F-2.12)", desc: "Diisi lengkap dan ditandatangani", where: "Dukcapil", who: "joint", group: "daftar" },
  { id: "saksi", title: "Fotokopi KTP 2 orang saksi", desc: "Saksi sudah dewasa dan hadir saat pencatatan", where: "Saksi", who: "joint", group: "daftar" },
  { id: "daftar-dukcapil", title: "Daftar pencatatan ke Dukcapil", desc: "Paling lambat 10 hari kerja sebelum hari-H", where: "Dukcapil", who: "joint", group: "daftar" },
];

// Docs that are the same whatever the religion share one check (key "common:<id>").
const shared = (items) => items.map((x) => ({ ...x, shared: true }));
PRIBADI.splice(0, PRIBADI.length, ...shared(PRIBADI));
CONDITIONAL.splice(0, CONDITIONAL.length, ...shared(CONDITIONAL));
DUKCAPIL.splice(0, DUKCAPIL.length, ...shared(DUKCAPIL));
export const SHARED_IDS = new Set([...PRIBADI, ...CONDITIONAL, ...DUKCAPIL].map((d) => d.id));

const agamaDocs = (items) => items.map((x) => ({ group: "agama", who: "joint", ...x }));

export const RELIGIONS = {
  islam: {
    label: "Islam", office: "KUA Kecamatan",
    note: "Daftar lewat SIMKAH atau langsung ke KUA, paling lambat 10 hari kerja sebelum akad. Nikah di KUA saat jam kerja gratis; di luar KUA dikenakan PNBP Rp 600.000.",
    docs: [
      ...PRIBADI,
      { id: "pasfoto", title: "Pas foto 2×3 & 4×6 latar biru", desc: "2×3 4 lembar, 4×6 2 lembar", where: "Studio foto", who: "both", group: "pribadi" },
      { id: "n1", title: "Surat pengantar nikah (N1)", desc: "Pengantar RT/RW lalu ke kelurahan", where: "Kelurahan", who: "both", group: "instansi" },
      { id: "sehat", title: "Surat keterangan sehat", desc: "Termasuk skrining kesehatan catin", where: "Puskesmas", who: "both", group: "instansi" },
      { id: "tt", title: "Imunisasi TT calon pengantin wanita", desc: "Kartu/surat imunisasi tetanus", where: "Puskesmas", who: "joint", group: "instansi" },
      { id: "rekomendasi", title: "Surat rekomendasi nikah", desc: "Dari KUA asal jika akad di luar kecamatan domisili", where: "KUA asal", who: "both", group: "instansi", cond: "domisili" },
      ...agamaDocs([
        { id: "n3", title: "Surat persetujuan calon pengantin (N3)", desc: "Ditandatangani kedua calon", where: "KUA" },
        { id: "wali", title: "Fotokopi KTP wali nikah", desc: "Beserta bukti hubungan wali (KK/akta)", where: "Keluarga calon wanita" },
        { id: "bimwin", title: "Sertifikat bimbingan perkawinan", desc: "Ikuti Bimwin dari Kemenag", where: "KUA / Kemenag" },
      ]),
      { id: "saksi-akad", title: "Fotokopi KTP 2 orang saksi", desc: "Laki-laki muslim, baligh, hadir saat akad", where: "Saksi", who: "joint", group: "daftar" },
      { id: "simkah", title: "Daftar nikah di SIMKAH / KUA", desc: "Unggah berkas dan pilih jadwal akad", where: "simkah4.kemenag.go.id", who: "joint", group: "daftar" },
      { id: "pnbp", title: "Bayar PNBP nikah di luar KUA", desc: "Rp 600.000 lewat bank persepsi, simpan bukti setor", where: "Bank", who: "joint", group: "daftar", cond: "luarKua" },
      { id: "rafak", title: "Pemeriksaan berkas (rafak) di KUA", desc: "Datang bersama wali untuk wawancara berkas", where: "KUA", who: "joint", group: "daftar" },
      ...CONDITIONAL,
    ],
  },
  kristen: {
    label: "Kristen", office: "Gereja + Dukcapil",
    note: "Pemberkatan di gereja lebih dulu, lalu pencatatan sipil di Dukcapil (sering bisa dilakukan petugas di gereja).",
    docs: [
      ...PRIBADI,
      ...agamaDocs([
        { id: "baptis", title: "Surat baptis / sidi", desc: "Fotokopi, dari gereja asal", where: "Gereja", who: "both" },
        { id: "katekisasi", title: "Sertifikat katekisasi / bina pranikah", desc: "Ikuti kelas pranikah gereja", where: "Gereja" },
        { id: "pemberkatan", title: "Surat keterangan pemberkatan nikah", desc: "Diterbitkan gereja setelah pemberkatan", where: "Gereja" },
      ]),
      ...DUKCAPIL,
      ...CONDITIONAL,
    ],
  },
  katolik: {
    label: "Katolik", office: "Paroki + Dukcapil",
    note: "Daftar ke paroki minimal 3 bulan sebelumnya untuk penyelidikan kanonik dan pengumuman, lalu catat sipil di Dukcapil.",
    docs: [
      ...PRIBADI,
      ...agamaDocs([
        { id: "baptis-baru", title: "Surat baptis terbaru", desc: "Diperbarui maks. 6 bulan sebelum pernikahan", where: "Paroki baptis", who: "both" },
        { id: "krisma", title: "Surat krisma", desc: "Fotokopi", where: "Paroki", who: "both" },
        { id: "kpp", title: "Sertifikat Kursus Persiapan Perkawinan", desc: "KPP dari keuskupan/paroki", where: "Paroki" },
        { id: "kanonik", title: "Penyelidikan kanonik", desc: "Wawancara dengan pastor paroki", where: "Paroki" },
        { id: "pengumuman", title: "Pengumuman perkawinan 3 kali", desc: "Diumumkan di paroki kedua calon", where: "Paroki" },
        { id: "sakramen", title: "Surat keterangan perkawinan gerejawi", desc: "Setelah sakramen perkawinan", where: "Paroki" },
      ]),
      ...DUKCAPIL,
      ...CONDITIONAL,
    ],
  },
  hindu: {
    label: "Hindu", office: "PHDI + Dukcapil",
    note: "Upacara pawiwahan dipimpin pemuka agama, lalu dicatat di Dukcapil dengan surat keterangan perkawinan.",
    docs: [
      ...PRIBADI,
      ...agamaDocs([
        { id: "ket-agama", title: "Surat keterangan beragama Hindu", desc: "Dari PHDI/banjar; Sudhi Wadani jika diperlukan", where: "PHDI / banjar", who: "both" },
        { id: "pawiwahan", title: "Surat keterangan upacara pawiwahan", desc: "Ditandatangani pemuka agama (pinandita/sulinggih)", where: "Pemuka agama" },
      ]),
      ...DUKCAPIL,
      ...CONDITIONAL,
    ],
  },
  buddha: {
    label: "Buddha", office: "Vihara + Dukcapil",
    note: "Pemberkatan oleh pandita di vihara, lalu pencatatan sipil di Dukcapil.",
    docs: [
      ...PRIBADI,
      ...agamaDocs([
        { id: "ket-umat", title: "Surat keterangan umat Buddha", desc: "Dari vihara/majelis", where: "Vihara", who: "both" },
        { id: "pemberkatan-buddha", title: "Surat keterangan perkawinan agama Buddha", desc: "Dari pandita yang memberkati", where: "Pandita" },
      ]),
      ...DUKCAPIL,
      ...CONDITIONAL,
    ],
  },
  konghucu: {
    label: "Konghucu", office: "Litang + Dukcapil",
    note: "Upacara Li Yuan di litang/klenteng, lalu pencatatan sipil di Dukcapil.",
    docs: [
      ...PRIBADI,
      ...agamaDocs([
        { id: "ket-umat-khc", title: "Surat keterangan umat Khonghucu", desc: "Dari MAKIN setempat", where: "MAKIN", who: "both" },
        { id: "liyuan", title: "Surat keterangan perkawinan (Li Yuan)", desc: "Dari rohaniwan MATAKIN", where: "Litang" },
      ]),
      ...DUKCAPIL,
      ...CONDITIONAL,
    ],
  },
};

export const defaultBerkas = (sample) =>
  sample
    ? {
        religion: "islam",
        flags: { domisili: true, luarKua: true },
        checks: {
          "common:ktp": { A: true, B: true }, "common:kk": { A: true, B: true }, "common:akta": { A: true, B: false },
          "islam:pasfoto": { A: true, B: true, note: "Sudah cetak di Studio Mawar" }, "islam:n1": { A: false, B: true },
          "islam:bimwin": { J: true },
        },
        custom: [],
      }
    : { religion: "islam", flags: {}, checks: {}, custom: [] };
