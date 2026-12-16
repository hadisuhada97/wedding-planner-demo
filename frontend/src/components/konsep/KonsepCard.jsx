import { ChevronRight, Image as ImageIcon } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { IconTile } from "@/components/shared/icons";
import { KONSEP_COLOR, PALETTES, groupOf } from "@/components/konsep/konsepMeta";
import { cn } from "@/lib/utils";

export const KonsepCard = ({ def, value, onOpen }) => {
  const { state } = useStore();
  const photos = (state.moodboard || []).filter((p) => p.konsepKey === def.key).length;
  const done = !!value?.choice;
  const swatch = def.key === "warna" && PALETTES[value?.choice];
  return (
    <button onClick={() => onOpen(def)} data-testid={`konsep-card-${def.key}`}
      className="flex w-full items-center gap-3 rounded-[20px] border border-berdua-line/70 bg-white p-3.5 text-left shadow-[0_2px_14px_rgba(43,33,30,0.04)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <IconTile icon={def.icon} color={KONSEP_COLOR[groupOf(def.key)]} />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-berdua-sub">{def.title}</p>
        <p className={cn("truncate text-sm font-bold", done ? "text-berdua-ink" : "text-berdua-sub/70")} data-testid={`konsep-choice-${def.key}`}>
          {done ? value.choice : "Belum ditentukan"}
        </p>
        {value?.note && <p className="truncate text-[11px] text-berdua-sub">{value.note}</p>}
        {photos > 0 && <p className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-[#3F5F7F]" data-testid={`konsep-photos-${def.key}`}><ImageIcon className="h-3 w-3" /> {photos} inspirasi</p>}
        {swatch && <div className="mt-1 flex gap-1">{swatch.map((c) => <span key={c} className="h-3 w-3 rounded-full ring-1 ring-berdua-line" style={{ background: c }} />)}</div>}
      </div>
      {done && (
        <span data-testid={`konsep-status-${def.key}`} className={cn("shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold", value.status === "diskusi" ? "bg-[#FBF3DC] text-[#705315]" : "bg-[#EBF4EC] text-[#2A5B32]")}>
          {value.status === "diskusi" ? "Diskusi" : "Fix"}
        </span>
      )}
      <ChevronRight className="h-4 w-4 shrink-0 text-berdua-sub" />
    </button>
  );
};
