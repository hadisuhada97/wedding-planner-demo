import { useState } from "react";
import { Plus } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { VendorHero } from "@/components/vendor/VendorHero";
import { VendorCard } from "@/components/vendor/VendorCard";
import { CompareView } from "@/components/vendor/CompareView";
import { VendorDialog } from "@/components/vendor/VendorDialog";
import { PayVendorDialog } from "@/components/vendor/PayVendorDialog";
import { isChosen, vendorStatus } from "@/components/vendor/vendorUtils";
import { Segmented, btnGhost } from "@/components/shared/ui-bits";
import { Sheet } from "@/components/layout/PageHeader";
import { cn } from "@/lib/utils";

const FILTERS = [
  { key: "all", label: "Semua", test: () => true },
  { key: "unpaid", label: "Belum lunas", test: (v) => vendorStatus(v).key !== "lunas" },
  { key: "lunas", label: "Lunas", test: (v) => vendorStatus(v).key === "lunas" },
];

const ChosenList = ({ onEdit, onPay }) => {
  const { state } = useStore();
  const [filter, setFilter] = useState("all");
  const chosen = state.vendors.filter(isChosen);
  const rows = chosen.filter(FILTERS.find((f) => f.key === filter).test);
  return (
    <div className="space-y-3" data-testid="chosen-list">
      <div className="flex gap-2">
        {FILTERS.map((f) => (
          <button key={f.key} data-testid={`vendor-filter-${f.key}`} onClick={() => setFilter(f.key)}
            className={cn("rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors", filter === f.key ? "border-berdua-ink bg-berdua-ink text-white" : "border-berdua-line bg-white text-berdua-sub")}>
            {f.label} {chosen.filter(f.test).length}
          </button>
        ))}
      </div>
      {rows.length === 0 && <p className="py-6 text-center text-sm text-berdua-sub" data-testid="chosen-empty">Belum ada vendor di sini. Pilih dari tab Banding harga.</p>}
      {rows.map((v) => <VendorCard key={v.id} v={v} onEdit={onEdit} onPay={onPay} />)}
    </div>
  );
};

export default function Vendor() {
  const [tab, setTab] = useState("terpilih");
  const [edit, setEdit] = useState(undefined);
  const [pay, setPay] = useState(null);
  return (
    <div data-testid="vendor-page">
      <VendorHero />
      <Sheet>
        <Segmented testid="vendor-tabs" options={[{ value: "terpilih", label: "Terpilih" }, { value: "banding", label: "Banding harga" }]} value={tab} onChange={setTab} />
        <button data-testid="vendor-add-btn" onClick={() => setEdit(null)} className={`${btnGhost} w-full border-dashed`}><Plus className="h-4 w-4" /> Tambah vendor / kandidat</button>
        <div key={tab} className="fade-up">
          {tab === "terpilih" ? <ChosenList onEdit={setEdit} onPay={setPay} /> : <CompareView onEdit={setEdit} />}
        </div>
      </Sheet>
      <VendorDialog open={edit !== undefined} onOpenChange={(o) => !o && setEdit(undefined)} vendor={edit} />
      <PayVendorDialog vendor={pay} onOpenChange={setPay} />
    </div>
  );
}
