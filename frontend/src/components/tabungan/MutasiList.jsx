import { useState } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { Card, SectionTitle } from "@/components/shared/ui-bits";
import { inputCls } from "@/components/shared/FormDialog";
import { fmtShort, rp } from "@/lib/format";

export const MutasiList = () => {
  const { state, actions, d } = useStore();
  const [cat, setCat] = useState("all");
  const [all, setAll] = useState(false);
  const rows = d.sortedTx.filter((t) => cat === "all" || t.categoryId === cat);
  const shown = all ? rows : rows.slice(0, 8);
  const remove = (t) => {
    actions.transactions.remove(t.id);
    toast("Transaksi dihapus", { action: { label: "Batalkan", onClick: () => actions.transactions.add(t) } });
  };
  return (
    <div className="space-y-2.5" data-testid="mutasi-list">
      <SectionTitle title="Mutasi" right={<span data-testid="mutasi-count">{rows.length} transaksi</span>} />
      <select data-testid="mutasi-filter-select" className={`${inputCls} bg-white`} value={cat} onChange={(e) => setCat(e.target.value)}>
        <option value="all">Semua kategori</option>
        {state.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <Card className="divide-y divide-berdua-line/70 p-0">
        {shown.length === 0 && <p className="p-4 text-sm text-berdua-sub">Belum ada transaksi.</p>}
        {shown.map((t) => (
          <div key={t.id} className="group flex items-center gap-3 p-3.5" data-testid={`mutasi-row-${t.id}`}>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-berdua-ink">{t.type === "save" ? "Menabung" : "Pembayaran"} · {d.catName(t.categoryId)}</p>
              <p className="truncate text-xs text-berdua-sub">
                {fmtShort(t.date)} · {t.method} · {t.by === "A" ? state.profile.nameA : state.profile.nameB}{t.note && ` · ${t.note}`}
              </p>
            </div>
            <b className={`shrink-0 text-sm ${t.type === "save" ? "text-[#2A5B32]" : "text-berdua-rose"}`}>{t.type === "save" ? "+" : "−"} {rp(t.amount)}</b>
            <button data-testid={`mutasi-delete-${t.id}`} onClick={() => remove(t)} className="text-[#C8BCB5] hover:text-[#B93838]" aria-label="Hapus transaksi"><Trash2 className="h-3.5 w-3.5" /></button>
          </div>
        ))}
      </Card>
      {rows.length > 8 && (
        <button data-testid="mutasi-toggle-all" onClick={() => setAll(!all)} className="w-full text-center text-sm font-semibold text-berdua-rose">
          {all ? "Tampilkan lebih sedikit" : `Lihat semua ${rows.length} transaksi`}
        </button>
      )}
    </div>
  );
};
