import { useState } from "react";
import { Share2 } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { KONSEP_DEFS } from "@/data/constants";
import { KonsepHero } from "@/components/konsep/KonsepHero";
import { KonsepCard } from "@/components/konsep/KonsepCard";
import { KonsepDialog } from "@/components/konsep/KonsepDialog";
import { KonsepShareDialog } from "@/components/konsep/KonsepShareDialog";
import { KONSEP_GROUPS } from "@/components/konsep/konsepMeta";
import { Card, SectionTitle, btnGhost } from "@/components/shared/ui-bits";
import { Sheet } from "@/components/layout/PageHeader";
import { cn } from "@/lib/utils";

const FILTERS = [
  { key: "all", label: "Semua", test: () => true },
  { key: "belum", label: "Belum ditentukan", test: (v) => !v?.choice },
  { key: "diskusi", label: "Diskusi", test: (v) => v?.choice && v.status === "diskusi" },
  { key: "fix", label: "Fix", test: (v) => v?.choice && v.status !== "diskusi" },
];

export default function Konsep() {
  const { state } = useStore();
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const [share, setShare] = useState(false);
  const k = state.konsep || {};
  const f = FILTERS.find((x) => x.key === filter);
  const groups = KONSEP_GROUPS.map((g) => ({ ...g, defs: g.keys.map((key) => KONSEP_DEFS.find((d) => d.key === key)).filter((d) => d && f.test(k[d.key])) })).filter((g) => g.defs.length);

  return (
    <div data-testid="konsep-page">
      <KonsepHero />
      <Sheet>
        <div className="flex items-center gap-2">
          <div className="no-scrollbar flex flex-1 gap-2 overflow-x-auto">
            {FILTERS.map((x) => (
              <button key={x.key} data-testid={`konsep-filter-${x.key}`} onClick={() => setFilter(x.key)}
                className={cn("shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors", filter === x.key ? "border-berdua-ink bg-berdua-ink text-white" : "border-berdua-line bg-white text-berdua-sub")}>
                {x.label} {KONSEP_DEFS.filter((d) => x.test(k[d.key])).length}
              </button>
            ))}
          </div>
          <button data-testid="konsep-share-btn" onClick={() => setShare(true)} className={`${btnGhost} h-9 w-9 shrink-0 px-0`} aria-label="Bagikan konsep"><Share2 className="h-4 w-4" /></button>
        </div>
        <div key={filter} className="fade-up space-y-5" data-testid="konsep-groups">
          {groups.length === 0 && <Card className="py-8 text-center text-sm text-berdua-sub" data-testid="konsep-empty">Tidak ada kategori di sini.</Card>}
          {groups.map((g) => (
            <div key={g.key} className="space-y-2.5" data-testid={`konsep-group-${g.key}`}>
              <SectionTitle title={g.label} right={`${g.keys.filter((key) => k[key]?.choice).length}/${g.keys.length} ditentukan`} />
              <div className="grid gap-2.5">
                {g.defs.map((d) => <KonsepCard key={d.key} def={d} value={k[d.key]} onOpen={setOpen} />)}
              </div>
            </div>
          ))}
        </div>
      </Sheet>
      <KonsepDialog def={open} onOpenChange={setOpen} />
      <KonsepShareDialog open={share} onOpenChange={setShare} />
    </div>
  );
}
