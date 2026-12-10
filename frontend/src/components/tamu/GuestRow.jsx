import { ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useStore } from "@/store/AppStore";
import { pax } from "@/components/tamu/GuestHero";
import { cn } from "@/lib/utils";

export const RSVP = {
  hadir: { label: "Hadir", cls: "bg-[#EBF4EC] text-[#2A5B32]" },
  pending: { label: "Belum RSVP", cls: "bg-[#FBF3DC] text-[#705315]" },
  tidak: { label: "Tidak hadir", cls: "bg-[#FDF0EE] text-[#B93838]" },
};

export const GuestRow = ({ g, onEdit }) => {
  const { state, actions } = useStore();
  const side = g.side === "A" ? state.profile.nameA : state.profile.nameB;
  const r = RSVP[g.rsvp] || RSVP.pending;
  const setRsvp = (rsvp) => {
    actions.guests.update(g.id, { rsvp });
    toast.success(`${g.name}: ${RSVP[rsvp].label}`);
  };
  return (
    <div className="flex items-center gap-3 p-3.5" data-testid={`guest-row-${g.id}`}>
      <button onClick={() => onEdit(g)} data-testid={`guest-edit-${g.id}`} className="flex min-w-0 flex-1 items-center gap-3 text-left">
        <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold", g.side === "A" ? "bg-[#F3E3E1] text-berdua-rose" : "bg-[#E4ECE2] text-[#4F6B52]")}>
          {g.name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase()}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-berdua-ink">{g.name}</span>
          <span className="block truncate text-xs text-berdua-sub">{g.group || "Teman"} · {pax(g)} orang · Pihak {side}</span>
        </span>
      </button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button data-testid={`guest-rsvp-${g.id}`} className={cn("flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold", r.cls)}>
            {r.label} <ChevronDown className="h-3 w-3" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="rounded-xl">
          {Object.entries(RSVP).map(([k, v]) => (
            <DropdownMenuItem key={k} data-testid={`guest-rsvp-option-${k}`} onClick={() => setRsvp(k)} className="text-sm">{v.label}</DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
