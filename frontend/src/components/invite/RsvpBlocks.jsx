import { useNavigate } from "react-router-dom";
import { MapPin, Clock } from "lucide-react";
import { EVENT_TYPES } from "@/data/constants";
import { Card } from "@/components/shared/ui-bits";
import { parseISO } from "@/lib/format";
import { dotTime } from "@/lib/time";

const DateBlock = ({ iso }) => {
  const dt = parseISO(iso);
  return (
    <span className="w-11 shrink-0 rounded-xl bg-[#F3E3E1] py-1.5 text-center text-berdua-rose">
      <b className="block font-display text-lg leading-none">{dt.getDate()}</b>
      <span className="text-[10px] font-bold uppercase">{dt.toLocaleDateString("id-ID", { weekday: "short" })}</span>
    </span>
  );
};

export const AgendaItems = ({ items, showDate, onEdit, empty, testid }) => {
  const navigate = useNavigate();
  const open = (it) => {
    if (it.source === "event") onEdit(it.ref);
    if (it.source === "task") navigate("/app/checklist");
    if (it.source === "installment") navigate("/app/tabungan");
  };
  return (
    <Card className="divide-y divide-berdua-line/70 overflow-hidden p-0" data-testid={testid}>
      {items.length === 0 && <p className="p-4 text-sm text-berdua-sub">{empty}</p>}
      {items.map((it) => {
        const t = EVENT_TYPES[it.type] || EVENT_TYPES.lainnya;
        return (
          <button key={it.id} data-testid={`agenda-${it.id}`} onClick={() => open(it)} className="flex w-full items-center gap-3 p-3.5 text-left transition-colors hover:bg-berdua-cream">
            {showDate ? <DateBlock iso={it.date} /> : <span className="h-10 w-1 shrink-0 rounded-full" style={{ background: t.color }} />}
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-berdua-ink">{it.title}</span>
              <span className="flex flex-wrap items-center gap-x-2 text-[11px] text-berdua-sub">
                <span className="font-semibold" style={{ color: t.color }}>{t.label}{it.paid ? " · Lunas" : ""}</span>
                {it.time && <span className="flex items-center gap-0.5"><Clock className="h-3 w-3" />{dotTime(it.time)}</span>}
                {it.location && <span className="flex items-center gap-0.5 truncate"><MapPin className="h-3 w-3" />{it.location}</span>}
              </span>
            </span>
          </button>
        );
      })}
    </Card>
  );
};
