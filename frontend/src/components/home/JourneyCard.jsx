import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Check } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { STAGES } from "@/data/constants";
import { relLabel } from "@/lib/format";
import { cn } from "@/lib/utils";
import { GuideDialog } from "@/components/home/GuideDialog";

const Y = (i) => (i % 2 ? 22 : 52);

const StagePath = ({ current }) => (
  <div className="relative h-[92px]" data-testid="journey-path">
    <svg className="absolute inset-x-0 top-0 h-[70px] w-full" viewBox="0 0 700 70" preserveAspectRatio="none">
      <polyline points={STAGES.map((_, i) => `${(i + 0.5) * 100},${Y(i)}`).join(" ")} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="2" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
    </svg>
    {STAGES.map((s, i) => (
      <div key={s.key} className="absolute flex -translate-x-1/2 flex-col items-center" style={{ left: `${((i + 0.5) / 7) * 100}%`, top: i % 2 ? 0 : 30 }}>
        {i % 2 === 1 && <span className="mb-1 text-[11px] text-white/60">{s.label}</span>}
        <span className={cn("grid place-items-center rounded-full border transition-colors",
          i === current ? "h-7 w-7 border-[#E3C07A] bg-[#E3C07A]/25 ring-4 ring-[#E3C07A]/15" : "h-3.5 w-3.5 border-white/50 bg-[#2f2522]",
          i < current && "border-[#9DB39A] bg-[#9DB39A]")}>
          {i === current && i < 6 && <span className="h-2.5 w-2.5 rounded-full bg-[#E3C07A]" />}
          {i === 6 && i !== current && <Heart className="h-2 w-2 fill-white text-white" />}
          {i < current && <Check className="h-2 w-2 text-[#2f2522]" strokeWidth={4} />}
        </span>
        {i % 2 === 0 && <span className={cn("mt-1 whitespace-nowrap text-[11px]", i === current ? "font-semibold text-white" : "text-white/60")}>{s.label}</span>}
      </div>
    ))}
  </div>
);

export const JourneyCard = () => {
  const { state, d } = useStore();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const t = d.nextTask;
  return (
    <div className="journey-card relative overflow-hidden rounded-[24px] p-4 text-white shadow-lg" data-testid="journey-card">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E3C07A]">Perjalanan kalian · Tahap {d.stageIdx + 1} dari 7</p>
      <div className="mt-3"><StagePath current={d.stageIdx} /></div>
      <div className="border-t border-white/10 pt-3">
        <div className="flex items-center gap-2 text-xs">
          {t && <span className={cn("rounded-full px-2.5 py-1 font-semibold", t.days < 0 ? "bg-[#B93838]/30 text-[#FFB4A8]" : "bg-white/10 text-white/90")}>{relLabel(t.days)}</span>}
          <span className="text-white/60" data-testid="journey-progress">{d.doneCount} dari {state.tasks.length} tugas selesai</span>
        </div>
        <h3 className="mt-2 font-display text-[22px] font-semibold leading-tight" data-testid="journey-next-task">{t ? t.title : "Semua tugas selesai!"}</h3>
        <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
          <button data-testid="journey-guide-btn" onClick={() => setOpen(true)} className="h-11 rounded-xl bg-white text-sm font-semibold text-berdua-ink transition-transform active:scale-[0.98]">Buka panduan →</button>
          <button data-testid="journey-checklist-btn" onClick={() => navigate("/app/checklist")} className="h-11 rounded-xl border border-white/25 px-4 text-sm font-semibold transition-colors hover:bg-white/10">Checklist</button>
        </div>
      </div>
      <GuideDialog open={open} onOpenChange={setOpen} stageIdx={d.stageIdx} />
    </div>
  );
};
