import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Heart, Settings, SlidersHorizontal, RotateCcw, Mail, PlayCircle, Hash, Download, Lock, ArrowRight, MessageSquareQuote, Send, Info, ScrollText, FileText, ShieldCheck, LogOut } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { Hero, PageHeader, Sheet } from "@/components/layout/PageHeader";
import { Card, SectionTitle } from "@/components/shared/ui-bits";
import { EditProfileDialog } from "@/components/lainnya/EditProfileDialog";
import { fmtLong } from "@/lib/format";

const locked = () => toast("Perlu akun asli", { description: "Fitur ini aktif setelah klaim akses lifetime." });

const MenuRow = ({ icon: Icon, label, onClick, lock, testid }) => (
  <button data-testid={testid} onClick={lock ? locked : onClick} className={`flex w-full items-center gap-3 p-3.5 text-left transition-colors hover:bg-berdua-cream ${lock ? "opacity-55" : ""}`}>
    <span className="grid h-8 w-8 place-items-center rounded-lg bg-berdua-soft text-berdua-ink"><Icon className="h-4 w-4" /></span>
    <span className="flex-1 text-sm font-semibold text-berdua-ink">{label}</span>
    {lock ? <span className="flex items-center gap-1 text-[11px] text-berdua-sub">Perlu akun asli <Lock className="h-3 w-3" /></span> : <ArrowRight className="h-4 w-4 text-berdua-sub" />}
  </button>
);

const PlanTile = ({ icon: Icon, label, bg, onClick, testid }) => (
  <button data-testid={testid} onClick={onClick} className="flex h-[104px] flex-col justify-between rounded-[18px] p-3 text-left transition-transform active:scale-[0.97]" style={{ background: bg }}>
    <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/80 text-berdua-ink"><Icon className="h-4 w-4" /></span>
    <span className="text-[13px] font-semibold leading-tight text-berdua-ink">{label}</span>
  </button>
);

export default function Lainnya() {
  const { state, actions, d } = useStore();
  const navigate = useNavigate();
  const [edit, setEdit] = useState(false);
  const p = state.profile;
  const go = (slug) => () => navigate(`/app/fitur/${slug}`);
  const logout = () => { actions.reset(); navigate("/"); };
  return (
    <div data-testid="lainnya-page">
      <Hero bg="linear-gradient(165deg,#7A3E42 0%,#9B5A5A 60%,#B57A76 100%)" testid="lainnya-hero">
        <PageHeader title="Lainnya" />
        <div className="flex items-center gap-4 px-5 pt-4">
          <img src={p.photo} alt="Foto pasangan" className="h-20 w-20 rounded-full border-2 border-white/70 object-cover" />
          <div className="flex-1">
            <p className="font-display text-[28px] font-semibold leading-tight" data-testid="lainnya-names">{p.nameA} <em className="text-[#F2C98A]">&</em> {p.nameB}</p>
            <span className="mt-1 inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-xs">{state.mode === "sample" ? "Akun demo" : "Demo · data sendiri"}</span>
          </div>
          <button data-testid="lainnya-edit-btn" onClick={() => setEdit(true)} className="self-start rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold backdrop-blur-md hover:bg-white/30">Edit</button>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2.5 px-5">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-3"><p className="text-xs text-white/75">Hari-H</p><p className="font-semibold" data-testid="lainnya-date">{fmtLong(p.weddingDate)}</p></div>
          <div className="rounded-2xl border border-white/20 bg-white/10 p-3"><p className="text-xs text-white/75">Menuju hari bahagia</p><p className="font-semibold" data-testid="lainnya-days">{d.daysLeft} hari lagi</p></div>
        </div>
      </Hero>
      <Sheet>
        <SectionTitle title="Akun & Akses" />
        <Card className="divide-y divide-berdua-line/70 overflow-hidden p-0">
          <MenuRow testid="menu-invite" icon={Heart} label="Undang Pasangan" onClick={() => toast("Undang pasangan", { description: "Di versi asli, pasanganmu login dengan email sendiri." })} />
          <MenuRow testid="menu-account" icon={Settings} label="Pengaturan Akun" lock />
          <MenuRow testid="menu-optional" icon={SlidersHorizontal} label="Fitur Opsional" onClick={go("opsional")} />
        </Card>
        <SectionTitle title="Perencanaan acara" />
        <div className="grid grid-cols-3 gap-2.5">
          <PlanTile testid="plan-reset" icon={RotateCcw} label="Atur Ulang Rencana" bg="#E4ECE2" onClick={() => navigate("/mulai", { state: { reset: true } })} />
          <PlanTile testid="plan-undangan" icon={Mail} label="Undangan" bg="#FBF3DC" onClick={go("undangan")} />
          <PlanTile testid="plan-rundown" icon={PlayCircle} label="Rundown Hari-H" bg="#ECE5F1" onClick={go("rundown")} />
          <PlanTile testid="plan-hashtag" icon={Hash} label="Hashtag Pernikahan" bg="#E3EBF3" onClick={() => toast(p.hashtag, { description: "Hashtag kalian. Ubah lewat tombol Edit." })} />
          <PlanTile testid="plan-download" icon={Download} label="Unduh & Bagikan" bg="#F1E7E0" onClick={locked} />
        </div>
        <SectionTitle title="Masukan" />
        <Card className="divide-y divide-berdua-line/70 overflow-hidden p-0">
          <MenuRow testid="menu-testimoni" icon={MessageSquareQuote} label="Kasih Testimoni" lock />
          <MenuRow testid="menu-saran" icon={Send} label="Kirim Saran & Masukan" lock />
        </Card>
        <SectionTitle title="Tentang Berdua Wedding" />
        <Card className="divide-y divide-berdua-line/70 overflow-hidden p-0">
          <MenuRow testid="menu-about" icon={Info} label="Tentang Kami" onClick={() => toast("Berdua Wedding", { description: "Wedding planner & aplikasi tabungan nikah untuk pasangan Indonesia. (Prototipe demo)" })} />
          <MenuRow testid="menu-changelog" icon={ScrollText} label="Log Update Aplikasi" onClick={() => toast("Versi demo 0.1", { description: "Home, Budget, Tabungan, Checklist & Lainnya." })} />
          <MenuRow testid="menu-terms" icon={FileText} label="Syarat & Ketentuan" onClick={() => toast("Syarat & Ketentuan", { description: "Belum tersedia di prototipe ini." })} />
          <MenuRow testid="menu-privacy" icon={ShieldCheck} label="Kebijakan Privasi" onClick={() => toast("Kebijakan Privasi", { description: "Data demo hanya tersimpan di browser ini (localStorage)." })} />
        </Card>
        <button data-testid="lainnya-logout-btn" onClick={logout} className="flex w-full items-center justify-center gap-2 rounded-full border border-[#E9C9C4] bg-white py-3 text-sm font-semibold text-[#B93838] hover:bg-[#FDF0EE]">
          <LogOut className="h-4 w-4" /> Keluar akun
        </button>
      </Sheet>
      <EditProfileDialog open={edit} onOpenChange={setEdit} />
    </div>
  );
}
