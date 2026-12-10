import { AlertTriangle, MapPin, User } from "lucide-react";
import { Card } from "@/components/shared/ui-bits";
import { endOf } from "@/components/rundown/rundownUtils";
import { dotTime, fmtDuration, toMin } from "@/lib/time";
import { cn } from "@/lib/utils";

const SESSION_COLOR = { Persiapan: "#B0912F", Akad: "#8C4A4D", Resepsi: "#4F6B52" };

const Item = ({ it, prev, onEdit, last }) => {
  const gap = prev ? toMin(it.time) - toMin(endOf(prev)) : 0;
  return (
    <>
      {gap < 0 && (
        <p className="ml-[68px] flex items-center gap-1 rounded-lg bg-[#FDF0EE] px-2 py-1 text-[11px] font-semibold text-[#B93838]" data-testid={`rundown-conflict-${it.id}`}>
          <AlertTriangle className="h-3 w-3" /> Bentrok {fmtDuration(-gap)} dengan acara sebelumnya
        </p>
      )}
      {gap >= 30 && <p className="ml-[68px] py-1 text-[11px] italic text-berdua-sub" data-testid={`rundown-gap-${it.id}`}>Jeda {fmtDuration(gap)}</p>}
      <button onClick={() => onEdit(it)} data-testid={`rundown-item-${it.id}`} className="group flex w-full gap-3 text-left">
        <span className="w-14 shrink-0 pt-3 text-right">
          <b className="block font-display text-[17px] leading-none text-berdua-ink">{dotTime(it.time)}</b>
          <span className="text-[10px] text-berdua-sub">s/d {dotTime(endOf(it))}</span>
        </span>
        <span className="relative flex flex-col items-center">
          <i className="mt-4 h-3 w-3 rounded-full border-2 border-white shadow" style={{ background: SESSION_COLOR[it.session] }} />
          {!last && <i className="w-px flex-1 bg-berdua-line" />}
        </span>
        <Card className="mb-2 flex-1 p-3 transition-shadow group-hover:shadow-md">
          <p className="text-sm font-semibold text-berdua-ink">{it.title}</p>
          <p className="mt-0.5 flex flex-wrap gap-x-2 text-[11px] text-berdua-sub">
            <span className="font-semibold" style={{ color: SESSION_COLOR[it.session] }}>{fmtDuration(Number(it.duration))}</span>
            {it.pic && <span className="flex items-center gap-0.5"><User className="h-3 w-3" />{it.pic}</span>}
            {it.location && <span className="flex items-center gap-0.5"><MapPin className="h-3 w-3" />{it.location}</span>}
          </p>
        </Card>
      </button>
    </>
  );
};

export const RundownTimeline = ({ items, onEdit }) => (
  <div data-testid="rundown-timeline">
    {items.map((it, i) => <Item key={it.id} it={it} prev={items[i - 1]} last={i === items.length - 1} onEdit={onEdit} />)}
  </div>
);

export const SessionChips = ({ value, onChange, counts }) => (
  <div className="no-scrollbar flex gap-2 overflow-x-auto" data-testid="rundown-session-chips">
    {Object.entries(counts).map(([k, n]) => (
      <button key={k} data-testid={`rundown-session-${k}`} onClick={() => onChange(k)}
        className={cn("shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors", value === k ? "border-berdua-ink bg-berdua-ink text-white" : "border-berdua-line bg-white text-berdua-sub")}>
        {k === "all" ? "Semua" : k} {n}
      </button>
    ))}
  </div>
);
