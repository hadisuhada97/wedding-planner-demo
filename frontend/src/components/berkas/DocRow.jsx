import { Check, MapPin, StickyNote } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { docKey, docProgress } from "@/components/berkas/berkasUtils";
import { cn } from "@/lib/utils";

const Pill = ({ on, label, onClick, testid }) => (
  <button type="button" onClick={onClick} data-testid={testid} aria-pressed={on}
    className={cn("flex h-8 min-w-0 items-center gap-1 rounded-full border px-2.5 text-[11px] font-bold transition-colors", on ? "border-[#2F5D5A] bg-[#2F5D5A] text-white" : "border-berdua-line bg-white text-berdua-sub hover:border-[#4E7F78]")}>
    <Check className={cn("h-3 w-3 shrink-0", !on && "opacity-30")} strokeWidth={3} />
    <span className="truncate">{label}</span>
  </button>
);

export const DocRow = ({ d, onNote }) => {
  const { state, actions } = useStore();
  const b = state.berkas;
  const key = docKey(b, d);
  const p = docProgress(b, d);
  const complete = p.done === p.total;
  const { nameA, nameB } = state.profile;
  const t = (who) => actions.toggleBerkas(key, who);
  return (
    <div className="p-3.5" data-testid={`berkas-row-${d.id}`}>
      <div className="flex items-start gap-3">
        <button onClick={() => onNote(d)} data-testid={`berkas-open-${d.id}`} className="min-w-0 flex-1 text-left">
          <span className={cn("block text-sm font-semibold", complete ? "text-berdua-sub line-through decoration-berdua-line" : "text-berdua-ink")}>{d.title}</span>
          {d.desc && <span className="block text-xs text-berdua-sub">{d.desc}</span>}
          <span className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
            {d.where && <span className="flex items-center gap-0.5 rounded-full bg-[#E4ECE2] px-2 py-0.5 text-[#4F6B52]"><MapPin className="h-2.5 w-2.5" />{d.where}</span>}
            {d.cond && <span className="rounded-full bg-[#FBF3DC] px-2 py-0.5 text-[#705315]">Kondisional</span>}
            {d.custom && <span className="rounded-full bg-[#ECE5F1] px-2 py-0.5 text-[#6B5585]">Tambahan</span>}
          </span>
          {p.c.note && <span className="mt-1 flex items-center gap-1 text-[11px] text-[#3F5F7F]" data-testid={`berkas-note-${d.id}`}><StickyNote className="h-3 w-3" />{p.c.note}</span>}
        </button>
      </div>
      <div className="mt-2 flex gap-1.5">
        {d.who === "joint" ? (
          <Pill on={!!p.c.J} label="Berdua" onClick={() => t("J")} testid={`berkas-check-${d.id}-J`} />
        ) : (
          <>
            <Pill on={!!p.c.A} label={nameA} onClick={() => t("A")} testid={`berkas-check-${d.id}-A`} />
            <Pill on={!!p.c.B} label={nameB} onClick={() => t("B")} testid={`berkas-check-${d.id}-B`} />
          </>
        )}
      </div>
    </div>
  );
};
