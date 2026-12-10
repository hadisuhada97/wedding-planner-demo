import { Link } from "react-router-dom";
import { useStore } from "@/store/AppStore";
import { COLORS } from "@/data/constants";
import { Card, ProgressBar, SectionTitle } from "@/components/shared/ui-bits";
import { IconTile } from "@/components/shared/icons";
import { jt, rp } from "@/lib/format";

const SplitCard = () => {
  const { state, d } = useStore();
  const { nameA, nameB, shareA } = state.profile;
  return (
    <Card data-testid="split-card">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-[20px] font-semibold text-berdua-ink">Siapa tanggung apa</h2>
        <span className="text-xs text-berdua-sub">per bulan</span>
      </div>
      <div className="mt-3 flex h-11 overflow-hidden rounded-xl text-sm font-bold text-white">
        <div className="flex items-center gap-2 bg-[#A86B6B] px-3 transition-[width] duration-500" style={{ width: `${shareA}%` }}>
          <span className="grid h-6 w-6 place-items-center rounded-full bg-white/25 text-[11px]">{nameA[0]}</span>{shareA}%
        </div>
        <div className="flex flex-1 items-center gap-2 bg-[#6E8B6B] px-3">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-white/25 text-[11px]">{nameB[0]}</span>{100 - shareA}%
        </div>
      </div>
      <div className="mt-3 flex justify-between">
        <div><p className="font-bold text-berdua-ink" data-testid="split-a-amount">{rp(d.perA)}</p><p className="text-xs text-berdua-sub">{nameA}</p></div>
        <div className="text-right"><p className="font-bold text-berdua-ink" data-testid="split-b-amount">{rp(d.perB)}</p><p className="text-xs text-berdua-sub">{nameB}</p></div>
      </div>
    </Card>
  );
};

const CatCard = ({ c }) => {
  const pct = c.budget ? Math.round((c.filled / c.budget) * 100) : 0;
  return (
    <Card className="p-3.5" data-testid={`filled-cat-${c.id}`}>
      <div className="flex items-start justify-between"><IconTile icon={c.icon} color={c.color} /><span className="font-display text-xl font-semibold text-berdua-ink">{pct}%</span></div>
      <p className="mt-2.5 text-sm font-semibold leading-tight text-berdua-ink">{c.name}</p>
      <p className="mt-0.5 text-xs text-berdua-sub"><b className="text-berdua-ink">{jt(c.filled)}</b> / {jt(c.budget)}</p>
      <ProgressBar className="mt-2" value={pct} color={COLORS[c.color].fg} />
    </Card>
  );
};

const Insight = ({ onOpenCategories }) => {
  const { d } = useStore();
  const gap = d.cats.filter((c) => c.filled > 0).sort((a, b) => (b.budget - b.filled) - (a.budget - a.filled))[0];
  if (!gap || gap.budget <= gap.filled) return null;
  const per = Math.ceil((gap.budget - gap.filled) / d.monthsLeft / 1e5) * 1e5;
  return (
    <div className="rounded-[20px] border border-[#E9D9A8] bg-[#FBF3DC] p-4 text-sm text-[#5d4610]" data-testid="budget-insight">
      <p><b>{gap.name}</b> masih kurang {jt(gap.budget - gap.filled)} ({Math.round((gap.filled / gap.budget) * 100)}% dari {jt(gap.budget)}). Kalau mulai sisihkan {jt(per)}/bulan, lunas sebelum hari-H.</p>
      <button data-testid="budget-insight-link" onClick={onOpenCategories} className="mt-2 font-semibold text-berdua-rose">Lihat {gap.name} →</button>
    </div>
  );
};

export const BudgetSummary = ({ onOpenCategories }) => {
  const { d } = useStore();
  const filled = d.cats.filter((c) => c.filled > 0);
  const empty = d.cats.filter((c) => c.filled === 0);
  return (
    <div className="space-y-5" data-testid="budget-summary">
      <SplitCard />
      <SectionTitle title="Kategori terisi" right={`${filled.length} dari ${d.cats.length}`} />
      <div className="grid grid-cols-2 gap-2.5">{filled.map((c) => <CatCard key={c.id} c={c} />)}</div>
      <Insight onOpenCategories={onOpenCategories} />
      {empty.length > 0 && (
        <Card data-testid="empty-categories">
          <p className="text-sm font-semibold text-berdua-ink">{empty.length} kategori belum terisi · {jt(empty.reduce((a, c) => a + c.budget, 0))}</p>
          <div className="mt-2 space-y-1.5">
            {empty.map((c) => (
              <div key={c.id} className="flex justify-between text-[13px] text-berdua-sub"><span>{c.name}</span><span className="font-semibold text-berdua-ink">{jt(c.budget)}</span></div>
            ))}
          </div>
        </Card>
      )}
      <Link to="/app/tabungan" data-testid="budget-to-tabungan" className="block text-center text-sm font-semibold text-berdua-rose">Lihat mutasi lengkap di Tabungan →</Link>
    </div>
  );
};
