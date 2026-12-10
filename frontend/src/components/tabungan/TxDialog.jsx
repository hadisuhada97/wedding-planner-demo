import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { METHODS } from "@/data/constants";
import { FormDialog, Field, MoneyInput, inputCls } from "@/components/shared/FormDialog";
import { btnPrimary } from "@/components/shared/ui-bits";
import { rp, toISO } from "@/lib/format";
import { cn } from "@/lib/utils";

export const TxDialog = ({ type, onOpenChange }) => {
  const { state, actions } = useStore();
  const open = !!type;
  const save = type === "save";
  const [f, setF] = useState({});
  useEffect(() => {
    if (open) setF({ amount: 0, categoryId: state.categories[0]?.id, by: "A", date: toISO(new Date()), method: "Transfer", note: "" });
  }, [open, state.categories]);

  const submit = () => {
    if (!f.amount) return toast.error("Isi nominal dulu ya");
    actions.transactions.add({ type, ...f });
    toast.success(save ? `Setoran ${rp(f.amount)} tercatat` : `Pembayaran ${rp(f.amount)} tercatat`);
    onOpenChange(null);
  };
  const { nameA, nameB } = state.profile;

  return (
    <FormDialog open={open} onOpenChange={() => onOpenChange(null)} testid="tx-dialog"
      title={save ? "Menabung" : "Membayar"} desc={save ? "Setoran masuk ke pos budget pilihan." : "Pembayaran vendor atau cicilan."}
      footer={<button data-testid="tx-submit-btn" onClick={submit} className={btnPrimary}>{save ? "Simpan setoran" : "Simpan pembayaran"}</button>}>
      <Field label="Nominal"><MoneyInput data-testid="tx-amount-input" value={f.amount} onChange={(amount) => setF({ ...f, amount })} /></Field>
      <Field label="Pos budget">
        <select data-testid="tx-category-select" className={inputCls} value={f.categoryId} onChange={(e) => setF({ ...f, categoryId: e.target.value })}>
          {state.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </Field>
      <Field label={save ? "Siapa yang setor" : "Siapa yang bayar"}>
        <div className="grid grid-cols-2 gap-2">
          {[["A", nameA], ["B", nameB]].map(([k, n]) => (
            <button key={k} type="button" data-testid={`tx-by-${k}`} onClick={() => setF({ ...f, by: k })}
              className={cn("h-10 rounded-xl border text-sm font-semibold", f.by === k ? "border-berdua-rose bg-[#F3E3E1] text-berdua-rose" : "border-berdua-line text-berdua-sub")}>{n}</button>
          ))}
        </div>
      </Field>
      <div className="grid grid-cols-2 gap-2">
        <Field label="Tanggal"><input data-testid="tx-date-input" type="date" className={inputCls} value={f.date || ""} onChange={(e) => setF({ ...f, date: e.target.value })} /></Field>
        <Field label="Metode">
          <select data-testid="tx-method-select" className={inputCls} value={f.method} onChange={(e) => setF({ ...f, method: e.target.value })}>
            {METHODS.map((m) => <option key={m}>{m}</option>)}
          </select>
        </Field>
      </div>
      <Field label="Catatan (opsional)"><input data-testid="tx-note-input" className={inputCls} value={f.note || ""} onChange={(e) => setF({ ...f, note: e.target.value })} placeholder={save ? "Misal: gajian bulan ini" : "Misal: DP dekorasi"} /></Field>
    </FormDialog>
  );
};
