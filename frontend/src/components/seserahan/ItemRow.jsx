import { Check, Package } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { jt } from "@/lib/format";
import { cn } from "@/lib/utils";

export const ItemRow = ({ x, onEdit, onBuy }) => {
  const { state, actions } = useStore();
  const buyer = x.by === "B" ? state.profile.nameB : state.profile.nameA;
  const diff = x.bought ? (x.price || 0) - (x.estimate || 0) : 0;
  const toggle = () => {
    if (!x.bought) return onBuy(x);
    const prev = { price: x.price, date: x.boughtDate, by: x.by, store: x.store };
    const packed = x.packed;
    actions.unbuySeserahan(x.id);
    toast(`${x.name} ditandai belum dibeli`, {
      action: { label: "Urungkan", onClick: () => { actions.buySeserahan(x.id, prev); if (packed) actions.seserahan.update(x.id, { packed }); } },
    });
  };
  return (
    <div className="flex items-center gap-3 p-3.5" data-testid={`seserahan-row-${x.id}`}>
      <button onClick={toggle} data-testid={`seserahan-toggle-${x.id}`} aria-label={x.bought ? "Tandai belum dibeli" : "Tandai sudah dibeli"}
        className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition-colors", x.bought ? "border-berdua-rose bg-berdua-rose text-white" : "border-berdua-line bg-white text-transparent hover:border-berdua-rose")}>
        <Check className="h-4 w-4" strokeWidth={3} />
      </button>
      <button onClick={() => onEdit(x)} data-testid={`seserahan-edit-${x.id}`} className="min-w-0 flex-1 text-left">
        <span className={cn("block truncate text-sm font-semibold", x.bought ? "text-berdua-sub line-through decoration-berdua-line" : "text-berdua-ink")}>
          {x.name}{x.qty > 1 && <span className="font-normal text-berdua-sub"> ×{x.qty}</span>}
        </span>
        <span className="block truncate text-xs text-berdua-sub">
          {x.bought ? `${jt(x.price)} · ${buyer}${x.store ? ` · ${x.store}` : ""}` : `Perkiraan ${jt(x.estimate)}${x.note ? ` · ${x.note}` : ""}`}
        </span>
        {diff > 0 && <span className="mt-0.5 block text-[11px] font-semibold text-[#B93838]">+{jt(diff)} dari perkiraan</span>}
      </button>
      {x.bought && (
        <button data-testid={`seserahan-pack-${x.id}`} onClick={() => { actions.seserahan.update(x.id, { packed: !x.packed }); toast.success(x.packed ? `${x.name}: belum dikemas` : `${x.name} sudah dikemas`); }}
          className={cn("flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors", x.packed ? "bg-[#EBF4EC] text-[#2A5B32]" : "bg-[#FBF3DC] text-[#705315]")}>
          <Package className="h-3 w-3" /> {x.packed ? "Dikemas" : "Kemas"}
        </button>
      )}
    </div>
  );
};
