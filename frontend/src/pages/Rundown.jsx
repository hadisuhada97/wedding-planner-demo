import { useState } from "react";
import { Plus, Share2 } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { RUNDOWN_SESSIONS } from "@/data/constants";
import { Hero, PageHeader, Sheet } from "@/components/layout/PageHeader";
import { BackPill } from "@/components/vendor/vendorUtils";
import { RundownTimeline, SessionChips } from "@/components/rundown/RundownTimeline";
import { RundownDialog } from "@/components/rundown/RundownDialog";
import { ShareDialog } from "@/components/rundown/ShareDialog";
import { endOf, longDay, sortRundown } from "@/components/rundown/rundownUtils";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { dotTime, fmtDuration, toMin } from "@/lib/time";

const RundownHero = ({ onShare }) => {
  const { state } = useStore();
  const rows = sortRundown(state.rundown);
  const first = rows[0];
  const end = rows.length ? Math.max(...rows.map((r) => toMin(endOf(r)))) : 0;
  return (
    <Hero bg="linear-gradient(170deg,#2B211E 0%,#3A2E2B 60%,#4A3A35 100%)" testid="rundown-hero">
      <PageHeader title="Rundown" />
      <BackPill />
      <div className="px-5 pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E3C07A]">{longDay(state.profile.weddingDate)}</p>
        <p className="font-display text-[44px] font-semibold leading-tight"><span data-testid="rundown-count">{rows.length}</span> <span className="text-2xl italic">acara</span></p>
        {first && (
          <p className="text-sm text-white/80" data-testid="rundown-span">
            {dotTime(first.time)} – {dotTime(`${String(Math.floor(end / 60)).padStart(2, "0")}:${String(end % 60).padStart(2, "0")}`)} · total {fmtDuration(end - toMin(first.time))}
          </p>
        )}
        <button data-testid="rundown-share-btn" onClick={onShare} className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-white text-sm font-semibold text-berdua-ink shadow-md transition-transform active:scale-[0.98]">
          <Share2 className="h-4 w-4" /> Bagikan ke keluarga
        </button>
      </div>
    </Hero>
  );
};

export default function Rundown() {
  const { state, actions } = useStore();
  const [session, setSession] = useState("all");
  const [edit, setEdit] = useState(undefined);
  const [share, setShare] = useState(false);
  const rows = sortRundown(state.rundown);
  const counts = { all: rows.length, ...Object.fromEntries(RUNDOWN_SESSIONS.map((s) => [s, rows.filter((r) => r.session === s).length])) };
  const shown = rows.filter((r) => session === "all" || r.session === session);
  return (
    <div data-testid="rundown-page">
      <RundownHero onShare={() => setShare(true)} />
      <Sheet>
        <SessionChips value={session} onChange={setSession} counts={counts} />
        <button data-testid="rundown-add-btn" onClick={() => setEdit(null)} className={`${btnGhost} w-full border-dashed`}><Plus className="h-4 w-4" /> Tambah acara</button>
        {shown.length ? (
          <RundownTimeline items={shown} onEdit={setEdit} />
        ) : (
          <div className="py-8 text-center" data-testid="rundown-empty">
            <p className="text-sm text-berdua-sub">Belum ada acara{session !== "all" && ` di sesi ${session}`}.</p>
            {rows.length === 0 && <button data-testid="rundown-template-btn" onClick={actions.resetRundown} className={`${btnPrimary} mt-3`}>Pakai template rundown</button>}
          </div>
        )}
      </Sheet>
      <RundownDialog open={edit !== undefined} onOpenChange={(o) => !o && setEdit(undefined)} item={edit} defaultSession={session === "all" ? undefined : session} />
      <ShareDialog open={share} onOpenChange={setShare} />
    </div>
  );
}
