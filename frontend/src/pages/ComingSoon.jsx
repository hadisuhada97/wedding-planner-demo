import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Hammer } from "lucide-react";
import { Hero, PageHeader, Sheet } from "@/components/layout/PageHeader";
import { Card, btnPrimary } from "@/components/shared/ui-bits";

const TITLES = {
  kalender: "Kalender", vendor: "Vendor", konsep: "Konsep Nikah", tamu: "Daftar Tamu", seserahan: "Seserahan",
  moodboard: "Mood Board", deeptalk: "Deep Talk", berkas: "Berkas Nikah", undangan: "Undangan Online",
  rundown: "Rundown Hari-H", opsional: "Fitur Opsional",
};

export default function ComingSoon() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const title = TITLES[slug] || "Fitur";
  return (
    <div data-testid="coming-soon-page">
      <Hero bg="linear-gradient(165deg,#7A3E42 0%,#9B5A5A 100%)">
        <PageHeader title={title} />
        <button data-testid="coming-soon-back" onClick={() => navigate(-1)} className="ml-5 mt-2 flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-sm font-semibold hover:bg-white/25">
          <ArrowLeft className="h-4 w-4" /> Kembali
        </button>
      </Hero>
      <Sheet>
        <Card className="py-10 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#F3E3E1] text-berdua-rose"><Hammer className="h-6 w-6" /></span>
          <h2 className="mt-4 font-display text-2xl font-semibold text-berdua-ink">{title} sedang disiapkan</h2>
          <p className="mx-auto mt-2 max-w-[280px] text-sm text-berdua-sub">Modul ini akan dibangun di tahap berikutnya, lengkap dengan tambah, ubah, hapus dan perhitungan otomatis.</p>
          <button data-testid="coming-soon-home" onClick={() => navigate("/app")} className={`${btnPrimary} mt-5`}>Kembali ke Home</button>
        </Card>
      </Sheet>
    </div>
  );
}
