import { Flame, Lock, MessageCircleHeart } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { Hero, PageHeader } from "@/components/layout/PageHeader";
import { BackPill } from "@/components/vendor/vendorUtils";
import { dtStats, entryStatus, todayKey } from "@/components/deeptalk/dtUtils";
import { cn } from "@/lib/utils";

export const DtHero = () => {
  const { state, actions } = useStore();
  const dt = state.deeptalk;
  const s = dtStats(dt);
  const names = { A: state.profile.nameA, B: state.profile.nameB };
  const st = entryStatus(dt.answers?.[todayKey()]);
  const statusText = st === "both" ? "Jawaban hari ini sudah terbuka" : st === "none" ? "Belum ada yang menjawab hari ini" : st === dt.me ? `Menunggu ${names[dt.me === "A" ? "B" : "A"]}` : `${names[st]} sudah menjawab — giliranmu`;
  return (
    <Hero bg="linear-gradient(165deg,#4E3D63 0%,#7A5C86 55%,#B48BA0 100%)" testid="dt-hero">
      <PageHeader title="Deep Talk" />
      <BackPill />
      <div className="px-5 pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">Satu pertanyaan setiap hari</p>
        <p className="mt-1 flex items-center gap-2 font-display text-[26px] font-semibold leading-tight" data-testid="dt-status">
          {st === "both" ? <MessageCircleHeart className="h-6 w-6" /> : <Lock className="h-5 w-5" />} {statusText}
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[[s.streak, "hari beruntun", "dt-streak", true], [s.revealed, "terbuka", "dt-revealed-count"], [s.best, "rekor", "dt-best"]].map(([v, l, id, flame]) => (
            <div key={id} className="rounded-2xl border border-white/20 bg-white/10 p-2.5 text-center">
              <p className="flex items-center justify-center gap-1 font-display text-2xl font-semibold" data-testid={id}>{flame && <Flame className="h-5 w-5 text-[#F2DDB0]" />}{v}</p>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-white/75">{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl bg-white/10 p-1" data-testid="dt-me-switch">
          <p className="px-2 pb-1 pt-1 text-[11px] font-semibold text-white/80">Siapa yang sedang memegang HP?</p>
          <div className="grid grid-cols-2 gap-1">
            {["A", "B"].map((w) => (
              <button key={w} data-testid={`dt-me-${w}`} onClick={() => actions.setDtMe(w)}
                className={cn("h-10 rounded-xl text-sm font-bold transition-colors", dt.me === w ? "bg-white text-[#4E3D63]" : "text-white hover:bg-white/10")}>{names[w]}</button>
            ))}
          </div>
        </div>
      </div>
    </Hero>
  );
};
