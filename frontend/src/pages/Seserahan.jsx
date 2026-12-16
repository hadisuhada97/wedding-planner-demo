import { useState } from "react";
import { Lightbulb, Plus, Share2 } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { SESERAHAN_GROUPS, SESERAHAN_KINDS } from "@/data/constants";
import { SeserahanHero } from "@/components/seserahan/SeserahanHero";
import { ItemRow } from "@/components/seserahan/ItemRow";
import { ItemDialog } from "@/components/seserahan/ItemDialog";
import { BuyDialog } from "@/components/seserahan/BuyDialog";
import { IdeasDialog } from "@/components/seserahan/IdeasDialog";
import { BudgetDialog } from "@/components/seserahan/BudgetDialog";
import { ShareListDialog } from "@/components/seserahan/ShareListDialog";
import { GROUP_META, itemCost } from "@/components/seserahan/seserahanUtils";
import { IconTile } from "@/components/shared/icons";
import { Card, Segmented, btnGhost } from "@/components/shared/ui-bits";
import { Sheet } from "@/components/layout/PageHeader";
import { jt, sum } from "@/lib/format";
import { cn } from "@/lib/utils";

const FILTERS = [
  { key: "all", label: "Semua", test: () => true },
  { key: "belum", label: "Belum dibeli", test: (x) => !x.bought },
  { key: "dibeli", label: "Sudah dibeli", test: (x) => x.bought },
  { key: "dikemas", label: "Dikemas", test: (x) => x.bought && x.packed },
];

export default function Seserahan() {
  const { state } = useStore();
  const [kind, setKind] = useState("seserahan");
  const [filter, setFilter] = useState("all");
  const [edit, setEdit] = useState(undefined);
  const [buy, setBuy] = useState(null);
  const [dialog, setDialog] = useState(null);
  const ofKind = state.seserahan.filter((x) => x.kind === kind);
  const rows = ofKind.filter(FILTERS.find((f) => f.key === filter).test);
  const groups = [...SESERAHAN_GROUPS, ...new Set(rows.map((x) => x.category).filter((c) => !SESERAHAN_GROUPS.includes(c)))]
    .map((g) => ({ g, items: rows.filter((x) => x.category === g) }))
    .filter((x) => x.items.length);
  const count = (k) => state.seserahan.filter((x) => x.kind === k).length;

  return (
    <div data-testid="seserahan-page">
      <SeserahanHero onEditBudget={() => setDialog("budget")} />
      <Sheet>
        <Segmented testid="seserahan-kind-tabs" options={Object.entries(SESERAHAN_KINDS).map(([k, v]) => ({ value: k, label: `${v.label.split(" ")[0]} · ${count(k)}` }))} value={kind} onChange={(k) => { setKind(k); setFilter("all"); }} />
        <p className="-mt-2 px-1 text-xs text-berdua-sub" data-testid="seserahan-kind-desc">{SESERAHAN_KINDS[kind].desc}</p>
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {FILTERS.map((f) => (
            <button key={f.key} data-testid={`seserahan-filter-${f.key}`} onClick={() => setFilter(f.key)}
              className={cn("shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors", filter === f.key ? "border-berdua-ink bg-berdua-ink text-white" : "border-berdua-line bg-white text-berdua-sub")}>
              {f.label} {ofKind.filter(f.test).length}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-[1fr_auto_auto] gap-2">
          <button data-testid="seserahan-add-btn" onClick={() => setEdit(null)} className={`${btnGhost} border-dashed px-3`}><Plus className="h-4 w-4" /> Tambah barang</button>
          <button data-testid="seserahan-ideas-btn" onClick={() => setDialog("ideas")} className={`${btnGhost} px-3`}><Lightbulb className="h-4 w-4" /> Ide</button>
          <button data-testid="seserahan-share-btn" onClick={() => setDialog("share")} className={`${btnGhost} w-11 px-0`} aria-label="Bagikan daftar"><Share2 className="h-4 w-4" /></button>
        </div>
        <div key={`${kind}-${filter}`} className="fade-up space-y-3" data-testid="seserahan-groups">
          {groups.length === 0 && (
            <Card className="py-8 text-center" data-testid="seserahan-empty">
              <p className="text-sm text-berdua-sub">{ofKind.length ? "Tidak ada barang yang cocok dengan filter ini." : "Belum ada barang. Mulai dari Ide atau tambah sendiri."}</p>
            </Card>
          )}
          {groups.map(({ g, items }) => {
            const meta = GROUP_META[g] || GROUP_META.Lainnya;
            return (
              <Card key={g} className="overflow-hidden p-0" data-testid={`seserahan-group-${g}`}>
                <div className="flex items-center gap-3 border-b border-berdua-line/70 bg-[#FBF7F4] px-3.5 py-2.5">
                  <IconTile icon={meta.icon} color={meta.color} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-berdua-ink">{g}</p>
                    <p className="text-[11px] text-berdua-sub">{items.filter((x) => x.bought).length}/{items.length} dibeli</p>
                  </div>
                  <p className="text-sm font-bold text-berdua-ink" data-testid={`seserahan-group-total-${g}`}>{jt(sum(items, itemCost))}</p>
                </div>
                <div className="divide-y divide-berdua-line/70">
                  {items.map((x) => <ItemRow key={x.id} x={x} onEdit={setEdit} onBuy={setBuy} />)}
                </div>
              </Card>
            );
          })}
        </div>
        {rows.length > 0 && <p className="text-center text-xs text-berdua-sub" data-testid="seserahan-list-total">{rows.length} barang · {jt(sum(rows, itemCost))} ditampilkan</p>}
      </Sheet>
      <ItemDialog open={edit !== undefined} onOpenChange={(o) => !o && setEdit(undefined)} item={edit} defaultKind={kind} />
      <BuyDialog item={buy} onOpenChange={setBuy} />
      <IdeasDialog open={dialog === "ideas"} onOpenChange={(o) => !o && setDialog(null)} kind={kind} />
      <BudgetDialog open={dialog === "budget"} onOpenChange={(o) => !o && setDialog(null)} />
      <ShareListDialog open={dialog === "share"} onOpenChange={(o) => !o && setDialog(null)} />
    </div>
  );
}
