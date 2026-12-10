import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { GuestHero, pax } from "@/components/tamu/GuestHero";
import { GuestRow, RSVP } from "@/components/tamu/GuestRow";
import { GuestDialog } from "@/components/tamu/GuestDialog";
import { Card, Segmented, btnGhost } from "@/components/shared/ui-bits";
import { inputCls } from "@/components/shared/FormDialog";
import { Sheet } from "@/components/layout/PageHeader";
import { cn } from "@/lib/utils";

export default function Tamu() {
  const { state } = useStore();
  const [side, setSide] = useState("all");
  const [rsvp, setRsvp] = useState("all");
  const [q, setQ] = useState("");
  const [edit, setEdit] = useState(undefined);
  const { nameA, nameB } = state.profile;
  const bySide = state.guests.filter((g) => side === "all" || g.side === side);
  const rows = bySide
    .filter((g) => rsvp === "all" || g.rsvp === rsvp)
    .filter((g) => g.name.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name, "id"));
  const chips = [["all", "Semua"], ...Object.entries(RSVP).map(([k, v]) => [k, v.label])];
  return (
    <div data-testid="tamu-page">
      <GuestHero />
      <Sheet>
        <Segmented testid="guest-side-tabs" options={[{ value: "all", label: "Semua" }, { value: "A", label: `Pihak ${nameA}` }, { value: "B", label: `Pihak ${nameB}` }]} value={side} onChange={setSide} />
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-berdua-sub" />
          <input data-testid="guest-search-input" className={`${inputCls} bg-white pl-9`} placeholder="Cari nama tamu…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {chips.map(([k, label]) => (
            <button key={k} data-testid={`guest-filter-${k}`} onClick={() => setRsvp(k)}
              className={cn("shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors", rsvp === k ? "border-berdua-ink bg-berdua-ink text-white" : "border-berdua-line bg-white text-berdua-sub")}>
              {label} {bySide.filter((g) => k === "all" || g.rsvp === k).length}
            </button>
          ))}
        </div>
        <button data-testid="guest-add-btn" onClick={() => setEdit(null)} className={`${btnGhost} w-full border-dashed`}><Plus className="h-4 w-4" /> Tambah tamu</button>
        <Card className="divide-y divide-berdua-line/70 overflow-hidden p-0" data-testid="guest-list">
          {rows.length === 0 && <p className="p-6 text-center text-sm text-berdua-sub" data-testid="guest-empty">Tidak ada tamu yang cocok.</p>}
          {rows.map((g) => <GuestRow key={g.id} g={g} onEdit={setEdit} />)}
        </Card>
        <p className="text-center text-xs text-berdua-sub" data-testid="guest-list-count">{rows.length} undangan · {rows.reduce((a, g) => a + pax(g), 0)} orang ditampilkan</p>
      </Sheet>
      <GuestDialog open={edit !== undefined} onOpenChange={(o) => !o && setEdit(undefined)} guest={edit} defaultSide={side === "all" ? "A" : side} />
    </div>
  );
}
