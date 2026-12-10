import { Phone, Pencil, Wallet } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { Card, ProgressBar } from "@/components/shared/ui-bits";
import { IconTile } from "@/components/shared/icons";
import { vendorStatus } from "@/components/vendor/vendorUtils";
import { jt, rp } from "@/lib/format";

export const VendorCard = ({ v, onEdit, onPay }) => {
  const { state } = useStore();
  const cat = state.categories.find((c) => c.id === v.categoryId);
  const st = vendorStatus(v);
  const pct = v.price ? Math.min(100, (v.paid / v.price) * 100) : 0;
  return (
    <Card className="p-3.5" data-testid={`vendor-card-${v.id}`}>
      <div className="flex items-start gap-3">
        <IconTile icon={cat?.icon || "tag"} color={cat?.color || "rose"} size="sm" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-semibold leading-snug text-berdua-ink">{v.name}</p>
            <span data-testid={`vendor-status-${v.id}`} className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${st.cls}`}>{st.label}</span>
          </div>
          <p className="text-xs text-berdua-sub">{cat?.name || "Umum"}</p>
        </div>
      </div>
      <div className="mt-3 flex items-end justify-between text-xs">
        <span className="text-berdua-sub">Terbayar <b className="text-berdua-ink">{jt(v.paid)}</b> dari {jt(v.price)}</span>
        {st.key !== "lunas" && <span className="text-berdua-sub">sisa <b className="text-berdua-rose" data-testid={`vendor-remaining-${v.id}`}>{rp(v.price - v.paid)}</b></span>}
      </div>
      <ProgressBar className="mt-1.5" value={pct} color={st.key === "lunas" ? "#6E8B6B" : "#A9874F"} />
      {(v.contact || v.note) && (
        <p className="mt-2 flex items-center gap-1.5 truncate text-[11px] text-berdua-sub">
          {v.contact && <><Phone className="h-3 w-3" />{v.contact}</>}{v.contact && v.note && " · "}{v.note}
        </p>
      )}
      <div className="mt-3 flex gap-2">
        <button data-testid={`vendor-edit-${v.id}`} onClick={() => onEdit(v)} className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full border border-berdua-line text-xs font-semibold text-berdua-ink hover:bg-berdua-soft">
          <Pencil className="h-3.5 w-3.5" /> Ubah
        </button>
        {st.key !== "lunas" && (
          <button data-testid={`vendor-pay-${v.id}`} onClick={() => onPay(v)} className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-berdua-rose text-xs font-semibold text-white hover:bg-[#7a3e42]">
            <Wallet className="h-3.5 w-3.5" /> {v.paid > 0 ? "Bayar lagi" : "Bayar DP"}
          </button>
        )}
      </div>
    </Card>
  );
};
