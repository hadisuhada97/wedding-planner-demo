import { ChevronLeft, ChevronRight } from "lucide-react";
import { EVENT_TYPES, WEEK_LABELS } from "@/data/constants";
import { Card } from "@/components/shared/ui-bits";
import { toISO } from "@/lib/format";
import { cn } from "@/lib/utils";

const navBtn = "grid h-8 w-8 place-items-center rounded-full border border-berdua-line text-berdua-ink hover:bg-berdua-soft";

export const MonthGrid = ({ y, m, items, selected, onSelect, onShift, onToday }) => {
  const offset = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  const today = toISO(new Date());
  const byDay = items.reduce((acc, it) => ({ ...acc, [it.date]: [...(acc[it.date] || []), it] }), {});
  const label = new Date(y, m, 1).toLocaleDateString("id-ID", { month: "long", year: "numeric" });
  return (
    <Card data-testid="month-grid">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[20px] font-semibold capitalize text-berdua-ink" data-testid="month-label">{label}</h2>
        <div className="flex items-center gap-1.5">
          <button data-testid="month-today-btn" onClick={onToday} className="h-8 rounded-full border border-berdua-line px-3 text-xs font-semibold text-berdua-ink hover:bg-berdua-soft">Hari ini</button>
          <button data-testid="month-prev-btn" onClick={() => onShift(-1)} className={navBtn} aria-label="Bulan sebelumnya"><ChevronLeft className="h-4 w-4" /></button>
          <button data-testid="month-next-btn" onClick={() => onShift(1)} className={navBtn} aria-label="Bulan berikutnya"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-7 text-center text-[11px] font-semibold text-berdua-sub">
        {WEEK_LABELS.map((w) => <span key={w} className="py-1">{w}</span>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: offset }).map((_, i) => <span key={`b${i}`} />)}
        {Array.from({ length: days }).map((_, i) => {
          const iso = `${y}-${String(m + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`;
          const list = byDay[iso] || [];
          const isHariH = list.some((x) => x.type === "harih");
          return (
            <button key={iso} data-testid={`day-${iso}`} onClick={() => onSelect(iso)}
              className={cn("flex h-11 flex-col items-center justify-center rounded-xl text-sm transition-colors",
                selected === iso ? "bg-berdua-espresso font-bold text-white" : isHariH ? "bg-[#F3E3E1] font-bold text-berdua-rose" : "text-berdua-ink hover:bg-berdua-soft",
                iso === today && selected !== iso && "ring-1 ring-berdua-rose")}>
              {i + 1}
              <span className="mt-0.5 flex h-1.5 gap-0.5">
                {list.slice(0, 3).map((x) => <i key={x.id} className="h-1.5 w-1.5 rounded-full" style={{ background: selected === iso ? "#fff" : EVENT_TYPES[x.type]?.color }} />)}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-berdua-sub">
        {Object.entries(EVENT_TYPES).map(([k, t]) => (
          <span key={k} className="flex items-center gap-1"><i className="h-1.5 w-1.5 rounded-full" style={{ background: t.color }} />{t.label}</span>
        ))}
      </div>
    </Card>
  );
};
