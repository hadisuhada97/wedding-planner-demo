import { useStore } from "@/store/AppStore";
import { STAGES } from "@/data/constants";
import { Hero, PageHeader } from "@/components/layout/PageHeader";
import { Ring } from "@/components/shared/ui-bits";
import { cn } from "@/lib/utils";

export const ChecklistHero = ({ stage, onStage }) => {
  const { state, d } = useStore();
  const shown = stage ?? d.stageIdx;
  const s = STAGES[shown];
  const total = state.tasks.length;
  return (
    <Hero bg="linear-gradient(170deg,#2B211E 0%,#3A2E2B 60%,#4A3A35 100%)" testid="checklist-hero">
      <PageHeader title="Checklist" />
      <div className="flex items-center gap-4 px-5 pt-3">
        <Ring value={total ? (d.doneCount / total) * 100 : 0}>
          <div>
            <p className="font-display text-[30px] font-semibold leading-none" data-testid="checklist-ring-count">{d.doneCount}/{total}</p>
            <p className="mt-1 text-[10px] text-white/70">tugas selesai</p>
          </div>
        </Ring>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E3C07A]">Tahap {shown + 1} dari 7</p>
          <h2 className="font-display text-[26px] font-semibold leading-tight" data-testid="checklist-stage-title">{s.title}</h2>
          <p className="text-[13px] text-white/75">Fokus tahap ini: {s.focus}</p>
        </div>
      </div>
      <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto px-5 pb-1" data-testid="checklist-stage-tabs">
        {STAGES.map((st, i) => {
          const tasks = state.tasks.filter((t) => t.stage === i);
          const pct = tasks.length ? (tasks.filter((t) => t.done).length / tasks.length) * 100 : 0;
          const active = stage === i;
          return (
            <button key={st.key} data-testid={`stage-tab-${st.key}`} onClick={() => onStage(active ? null : i)}
              className={cn("min-w-[78px] shrink-0 rounded-2xl border px-3 py-2.5 text-left transition-colors", active ? "border-white bg-white text-berdua-ink" : "border-white/15 bg-white/5 text-white/80 hover:bg-white/10", !active && i === d.stageIdx && "border-[#E3C07A]/60")}>
              <span className="text-xs font-semibold">{st.label}</span>
              <span className={cn("mt-2 block h-1 rounded-full", active ? "bg-berdua-soft" : "bg-white/15")}>
                <span className="block h-full rounded-full bg-[#E3C07A]" style={{ width: `${pct}%` }} />
              </span>
            </button>
          );
        })}
      </div>
    </Hero>
  );
};
