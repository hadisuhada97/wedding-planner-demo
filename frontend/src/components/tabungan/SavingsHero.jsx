import { Sprout, Leaf, TreePine, PartyPopper } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { Hero, PageHeader } from "@/components/layout/PageHeader";
import { jt, jtNum, rp } from "@/lib/format";
import { cn } from "@/lib/utils";

const MILES = [
  { v: 25, icon: Sprout }, { v: 50, icon: Leaf }, { v: 75, icon: TreePine }, { v: 100, icon: PartyPopper },
];

const Coins = ({ pct }) => (
  <div className="flex flex-col items-center" aria-hidden>
    <span className="mb-1 font-display text-xl font-semibold" data-testid="savings-pct">{Math.round(pct)}%</span>
    {Array.from({ length: 7 }).map((_, i) => (
      <span key={i} className={cn("-mt-1.5 h-3 w-16 rounded-[50%] border", i >= 7 - Math.max(1, Math.round((pct / 100) * 7)) ? "border-[#B89040] bg-[#E3C07A]" : "border-white/30 bg-white/5")} />
    ))}
  </div>
);

export const SavingsHero = () => {
  const { d } = useStore();
  return (
    <Hero bg="linear-gradient(165deg,#3F5A42 0%,#4F6B52 50%,#6E8B6B 100%)" testid="savings-hero">
      <PageHeader title="Tabungan" />
      <div className="flex items-start justify-between px-5 pt-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">Total tersimpan</p>
          <p className="font-display text-[38px] font-semibold leading-tight" data-testid="savings-total">{rp(d.collected)}</p>
          <p className="text-sm text-white/80">dari target {jt(d.target)} · {d.daysLeft} hari lagi</p>
          <div className="mt-3 flex flex-wrap gap-1.5 text-xs font-semibold">
            <span data-testid="savings-track-status" className={cn("rounded-full px-2.5 py-1", d.onTrack ? "bg-white text-[#2A5B32]" : "bg-[#FBF3DC] text-[#705315]")}>
              {d.onTrack ? "✓ Di jalur" : "! Tertinggal"}
            </span>
            <span className="rounded-full bg-white/15 px-2.5 py-1" data-testid="savings-month-in">+{jtNum(d.monthSaved)} masuk</span>
            <span className="rounded-full bg-white/15 px-2.5 py-1" data-testid="savings-month-out">−{jtNum(d.monthPaid)} keluar</span>
          </div>
        </div>
        <Coins pct={d.pct} />
      </div>
      <div className="relative mx-5 mt-6" data-testid="savings-milestones">
        <div className="absolute left-4 right-4 top-[18px] h-1 rounded-full bg-white/20">
          <div className="h-full rounded-full bg-[#F2DDB0] transition-[width] duration-700" style={{ width: `${d.pct}%` }} />
        </div>
        <div className="relative flex justify-between">
          {MILES.map(({ v, icon: I }) => (
            <div key={v} className="flex flex-col items-center gap-1">
              <span className={cn("grid h-9 w-9 place-items-center rounded-full border-2", d.pct >= v ? "border-[#F2DDB0] bg-[#F2DDB0] text-[#4F6B52]" : "border-white/30 bg-[#4F6B52] text-white/60")}>
                <I className="h-4 w-4" />
              </span>
              <span className="text-[11px] font-semibold">{v}%</span>
            </div>
          ))}
        </div>
      </div>
    </Hero>
  );
};
