import { useState } from "react";
import { ChevronDown, CalendarDays } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { COLORS } from "@/data/constants";
import { Hero, PageHeader } from "@/components/layout/PageHeader";
import { jt, rp } from "@/lib/format";

export const BudgetHero = () => {
  const { d } = useStore();
  const [open, setOpen] = useState(false);
  const filled = d.cats.filter((c) => c.filled > 0);
  return (
    <Hero bg="linear-gradient(165deg,#7D6C28 0%,#9C8638 55%,#B49A45 100%)" testid="budget-hero">
      <PageHeader title="Budget" />
      <div className="px-5 pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">Target keseluruhan</p>
        <p className="font-display text-[48px] font-semibold leading-tight" data-testid="budget-target">{jt(d.target)}</p>
        <div className="mt-2 flex items-end justify-between">
          <div>
            <p className="text-xs text-white/80">Sudah terkumpul</p>
            <p className="flex items-center gap-2 text-2xl font-bold" data-testid="budget-collected">
              {jt(d.collected)}
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs" data-testid="budget-pct">{Math.round(d.pct)}%</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-white/80">Masih kurang</p>
            <p className="font-semibold" data-testid="budget-remaining">{jt(d.remaining)}</p>
          </div>
        </div>
        <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-white/20" data-testid="budget-segment-bar">
          {filled.map((c) => (
            <span key={c.id} className="h-full border-r border-white/40" style={{ width: `${(c.filled / d.target) * 100}%`, background: COLORS[c.color].bg }} />
          ))}
        </div>
        <button data-testid="budget-breakdown-toggle" onClick={() => setOpen(!open)} className="mt-3 flex w-full items-center justify-between rounded-xl bg-white/15 px-3 py-2.5 text-xs backdrop-blur-md">
          <span><b>Rincian per pos</b> · {filled.length} terisi, {d.cats.length - filled.length} belum</span>
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        {open && (
          <div className="mt-2 space-y-1.5 rounded-xl bg-white/10 p-3 text-xs fade-up" data-testid="budget-breakdown-list">
            {filled.map((c) => (
              <div key={c.id} className="flex justify-between">
                <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full" style={{ background: COLORS[c.color].bg }} />{c.name}</span>
                <b>{jt(c.filled)}</b>
              </div>
            ))}
          </div>
        )}
        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white p-3.5 text-berdua-ink shadow-md">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#F4ECD4] text-[#8B7A2E]"><CalendarDays className="h-5 w-5" /></span>
          <div className="flex-1">
            <p className="text-xs text-berdua-sub">Perlu nabung tiap bulan</p>
            <p className="text-lg font-bold" data-testid="budget-per-month">{rp(d.perMonth)}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold" data-testid="budget-months-left">{d.monthsLeft}</p>
            <p className="text-[11px] text-berdua-sub">bulan lagi</p>
          </div>
        </div>
      </div>
    </Hero>
  );
};
