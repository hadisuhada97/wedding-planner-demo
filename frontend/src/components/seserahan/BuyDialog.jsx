import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { FormDialog, Field, MoneyInput, inputCls } from "@/components/shared/FormDialog";
import { btnPrimary } from "@/components/shared/ui-bits";
import { jt, toISO } from "@/lib/format";
import { cn } from "@/lib/utils";

export const BuyDialog = ({ item, onOpenChange }) => {
  const { state, actions } = useStore();
  const [f, setF] = useState({});
  useEffect(() => {
    if (item) setF({ price: item.estimate || 0, date: toISO(new Date()), by: item.kind === "hantaran" ? "B" : "A", store: item.store || "" });
  }, [item]);
  const save = () => {
    if (!f.price) return toast.error("Isi harga belinya dulu");
    actions.buySeserahan(item.id, f);
    toast.success(`${item.name} sudah dibeli`, { description: "Tercatat di daftar seserahan, tidak mengubah Budget." });
    onOpenChange(null);
  };
  const { nameA, nameB } = state.profile;
  return (
    <FormDialog open={!!item} onOpenChange={(o) => !o && onOpenChange(null)} testid="seserahan-buy-dialog" title="Tandai sudah dibeli" desc={item ? `${item.name} · perkiraan ${jt(item.estimate)}` : undefined}
      footer={<button data-testid="seserahan-buy-save-btn" onClick={save} className={`${btnPrimary} w-full`}>Simpan</button>}>
      <Field label="Harga beli total"><MoneyInput data-testid="seserahan-buy-price-input" value={f.price} onChange={(v) => setF({ ...f, price: v })} /></Field>
      <div className="space-y-1.5">
        <span className="text-xs font-semibold text-berdua-sub">Dibeli oleh</span>
        <div className="grid grid-cols-2 gap-2">
          {[["A", nameA], ["B", nameB]].map(([k, n]) => (
            <button key={k} type="button" data-testid={`seserahan-buy-by-${k}`} onClick={() => setF({ ...f, by: k })}
              className={cn("h-10 rounded-xl border text-sm font-semibold", f.by === k ? "border-berdua-rose bg-[#F3E3E1] text-berdua-rose" : "border-berdua-line text-berdua-sub")}>{n}</button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Field label="Tanggal"><input data-testid="seserahan-buy-date-input" type="date" className={inputCls} value={f.date || ""} onChange={(e) => setF({ ...f, date: e.target.value })} /></Field>
        <Field label="Toko"><input data-testid="seserahan-buy-store-input" className={inputCls} value={f.store || ""} onChange={(e) => setF({ ...f, store: e.target.value })} placeholder="mis. Shopee" /></Field>
      </div>
    </FormDialog>
  );
};
