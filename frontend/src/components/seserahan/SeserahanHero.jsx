import { Pencil } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { Hero, PageHeader } from "@/components/layout/PageHeader";
import { BackPill } from "@/components/vendor/vendorUtils";
import { seserahanStats } from "@/components/seserahan/seserahanUtils";
import { jt } from "@/lib/format";
import { cn } from "@/lib/utils";

export const SeserahanHero = ({ onEditBudget }) => {
  const { state } = useStore();
  const s = seserahanStats(state.seserahan, state.seserahanBudget || 0);
  const over = s.budgetLeft < 0;
  const budgetPct = s.budget ? Math.min(100, (s.projected / s.budget) * 100) : 0;
  return (
    <Hero bg="linear-gradient(165deg,#7A3E42 0%,#9B5A5A 55%,#C08A80 100%)" testid="seserahan-hero">
      <PageHeader title="Seserahan" />
      <BackPill />
      <div className="px-5 pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">Perkiraan total seserahan</p>
        <p className="font-display text-[44px] font-semibold leading-tight" data-testid="seserahan-projected">{jt(s.projected)}</p>
        <div className="mt-2 flex justify-between text-sm">
          <div><p className="text-xs text-white/75">Sudah dibelanjakan</p><p className="font-bold" data-testid="seserahan-spent">{jt(s.spent)}</p></div>
          <div className="text-right"><p className="text-xs text-white/75">Sisa perkiraan</p><p className="font-bold" data-testid="seserahan-remaining">{jt(s.remainingEst)}</p></div>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/20">
          <div className="h-full rounded-full bg-[#F2DDB0] transition-[width] duration-700" style={{ width: `${s.pct}%` }} />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5 text-xs font-semibold" data-testid="seserahan-chips">
          <span className="rounded-full bg-white/15 px-2.5 py-1" data-testid="seserahan-bought-count">{s.boughtCount}/{s.count} dibeli</span>
          <span className="rounded-full bg-white/15 px-2.5 py-1">{s.packedCount} sudah dikemas</span>
          {s.savedVsEstimate !== 0 && (
            <span className="rounded-full bg-white/15 px-2.5 py-1" data-testid="seserahan-saved">
              {s.savedVsEstimate > 0 ? `Hemat ${jt(s.savedVsEstimate)}` : `Lebih ${jt(-s.savedVsEstimate)}`} dari perkiraan
            </span>
          )}
        </div>
        <button onClick={onEditBudget} data-testid="seserahan-budget-card" className="mt-4 block w-full rounded-2xl bg-white p-3.5 text-left text-berdua-ink shadow-md transition-transform active:scale-[0.99]">
          <div className="flex items-center justify-between">
            <p className="text-xs text-berdua-sub">Target dana seserahan (terpisah dari Budget)</p>
            <Pencil className="h-3.5 w-3.5 text-berdua-sub" />
          </div>
          <p className="text-lg font-bold" data-testid="seserahan-budget">{jt(s.budget)}</p>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#F1E7E0]">
            <div className={cn("h-full rounded-full transition-[width] duration-700", over ? "bg-[#B93838]" : "bg-berdua-rose")} style={{ width: `${budgetPct}%` }} />
          </div>
          <p className={cn("mt-1 text-[11px] font-semibold", over ? "text-[#B93838]" : "text-[#2A5B32]")} data-testid="seserahan-budget-status">
            {over ? `Perkiraan melebihi target ${jt(-s.budgetLeft)}` : `Masih ada ruang ${jt(s.budgetLeft)}`}
          </p>
        </button>
      </div>
    </Hero>
  );
};
