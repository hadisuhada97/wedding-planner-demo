import { toast } from "sonner";
import { Check, Pencil } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { Card } from "@/components/shared/ui-bits";
import { IconTile } from "@/components/shared/icons";
import { isChosen } from "@/components/vendor/vendorUtils";
import { jt } from "@/lib/format";
import { cn } from "@/lib/utils";

const Row = ({ v, max, cheapest, budget, onEdit }) => {
  const { state, actions } = useStore();
  const chosen = isChosen(v);
  const diff = budget - v.price;
  const choose = () => {
    const current = state.vendors.find((x) => x.id !== v.id && x.categoryId === v.categoryId && isChosen(x));
    if (current?.paid > 0) return toast.error(`${current.name} sudah dibayar ${jt(current.paid)}`, { description: "Vendor yang sudah dibayar tidak bisa diganti dari sini." });
    actions.chooseVendor(v);
    toast.success(`${v.name} dipilih`, { description: "Vendor lain di kategori ini jadi kandidat." });
  };
  return (
    <div className={cn("p-3.5", chosen && "bg-[#FBF7F4]")} data-testid={`compare-row-${v.id}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-berdua-ink">
            {v.name}
            {cheapest && <span className="rounded-full bg-[#EBF4EC] px-1.5 py-0.5 text-[10px] font-bold text-[#2A5B32]">Termurah</span>}
          </p>
          {v.note && <p className="truncate text-[11px] text-berdua-sub">{v.note}</p>}
        </div>
        <b className="shrink-0 text-sm text-berdua-ink">{jt(v.price)}</b>
      </div>
      <div className="mt-2 h-2 rounded-full bg-berdua-soft">
        <div className={cn("h-full rounded-full", chosen ? "bg-berdua-rose" : "bg-[#C9B8AE]")} style={{ width: `${(v.price / max) * 100}%` }} />
      </div>
      <div className="mt-2 flex items-center justify-between text-[11px]">
        <span className={diff >= 0 ? "text-[#2A5B32]" : "text-[#B93838]"} data-testid={`compare-diff-${v.id}`}>
          {diff === 0 ? "Pas dengan budget" : diff > 0 ? `Di bawah budget ${jt(diff)}` : `Lebih ${jt(-diff)} dari budget`}
        </span>
        <span className="flex gap-1.5">
          <button data-testid={`compare-edit-${v.id}`} onClick={() => onEdit(v)} className="grid h-7 w-7 place-items-center rounded-full border border-berdua-line text-berdua-sub hover:bg-white" aria-label="Ubah"><Pencil className="h-3 w-3" /></button>
          {chosen ? (
            <span className="flex items-center gap-1 rounded-full bg-berdua-rose px-2.5 py-1 font-bold text-white"><Check className="h-3 w-3" /> Dipilih</span>
          ) : (
            <button data-testid={`compare-choose-${v.id}`} onClick={choose} className="rounded-full border border-berdua-rose px-2.5 py-1 font-bold text-berdua-rose hover:bg-[#F3E3E1]">Pilih</button>
          )}
        </span>
      </div>
    </div>
  );
};

export const CompareView = ({ onEdit }) => {
  const { state } = useStore();
  const groups = state.categories
    .map((c) => ({ c, list: state.vendors.filter((v) => v.categoryId === c.id).sort((a, b) => a.price - b.price) }))
    .filter((g) => g.list.length);
  if (!groups.length) return <p className="py-8 text-center text-sm text-berdua-sub">Belum ada vendor. Tambahkan kandidat hasil survei.</p>;
  return (
    <div className="space-y-4" data-testid="compare-view">
      {groups.map(({ c, list }) => (
        <Card key={c.id} className="overflow-hidden p-0" data-testid={`compare-group-${c.id}`}>
          <div className="flex items-center gap-3 border-b border-berdua-line/70 p-3.5">
            <IconTile icon={c.icon} color={c.color} size="sm" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-berdua-ink">{c.name}</p>
              <p className="text-[11px] text-berdua-sub">{list.length} kandidat · budget {jt(c.budget)}</p>
            </div>
          </div>
          <div className="divide-y divide-berdua-line/70">
            {list.map((v, i) => (
              <Row key={v.id} v={v} max={list[list.length - 1].price || 1} cheapest={i === 0 && list.length > 1} budget={c.budget} onEdit={onEdit} />
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
};
