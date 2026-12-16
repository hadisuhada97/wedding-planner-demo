import { Eye, Send, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { Hero, PageHeader } from "@/components/layout/PageHeader";
import { BackPill } from "@/components/vendor/vendorUtils";
import { THEMES } from "@/data/invitation";
import { funnel, previewUrl } from "@/components/undangan/undanganUtils";
import { toISO } from "@/lib/format";

const Stat = ({ label, value, testid }) => (
  <div className="rounded-2xl border border-white/20 bg-white/10 p-2.5 text-center">
    <p className="font-display text-2xl font-semibold" data-testid={testid}>{value}</p>
    <p className="text-[10px] font-semibold uppercase tracking-wider text-white/75">{label}</p>
  </div>
);

export const UndanganHero = () => {
  const { state, actions } = useStore();
  const inv = state.invitation;
  const f = funnel(state.guests);
  const live = inv.status === "terbit";
  const toggle = () => {
    if (live) {
      actions.setInvitation({ status: "draf" });
      toast("Undangan ditarik ke draf", { description: "Link tamu menampilkan 'belum diterbitkan'." });
    } else {
      if (!inv.events.length) return toast.error("Tambahkan minimal satu acara dulu");
      actions.setInvitation({ status: "terbit", publishedAt: toISO(new Date()) });
      toast.success("Undangan diterbitkan!", { description: "Sekarang kirim link pribadi ke tiap tamu." });
    }
  };
  return (
    <Hero bg="linear-gradient(165deg,#6B5320 0%,#8B7A2E 55%,#B9A35C 100%)" testid="undangan-hero">
      <PageHeader title="Undangan" />
      <BackPill />
      <div className="flex items-start gap-4 px-5 pt-4">
        <div className="min-w-0 flex-1">
          <span data-testid="undangan-status" className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-bold ${live ? "bg-[#EBF4EC] text-[#2A5B32]" : "bg-white/20 text-white"}`}>{live ? "Terbit" : "Draf"}</span>
          <p className="mt-2 font-display text-[30px] font-semibold leading-tight">Undangan online</p>
          <p className="truncate text-xs text-white/80" data-testid="undangan-slug">berdua.app/u/{inv.slug} · tema {THEMES[inv.theme]?.label}</p>
          <div className="mt-3 flex gap-2">
            <a href={previewUrl(inv)} target="_blank" rel="noreferrer" data-testid="undangan-preview-btn" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white/15 px-4 text-xs font-semibold backdrop-blur-md hover:bg-white/25"><Eye className="h-4 w-4" /> Pratinjau</a>
            <button onClick={toggle} data-testid="undangan-publish-btn" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-bold text-[#6B5320] hover:bg-white/90">
              {live ? <><Undo2 className="h-4 w-4" /> Tarik ke draf</> : <><Send className="h-4 w-4" /> Terbitkan</>}
            </button>
          </div>
        </div>
        <div className="h-[120px] w-[82px] shrink-0 overflow-hidden rounded-2xl bg-cover bg-center shadow-lg ring-2 ring-white/50" style={{ backgroundImage: `url(${THEMES[inv.theme]?.cover})` }} data-testid="undangan-hero-cover" />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 px-5">
        <Stat label={`Terkirim /${f.total}`} value={f.terkirim} testid="undangan-sent" />
        <Stat label="Dibuka" value={f.dibuka} testid="undangan-opened" />
        <Stat label="Menjawab" value={f.menjawab} testid="undangan-responded" />
      </div>
    </Hero>
  );
};
