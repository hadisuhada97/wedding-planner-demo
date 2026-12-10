import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { METHODS } from "@/data/constants";
import { FormDialog, Field, MoneyInput, inputCls } from "@/components/shared/FormDialog";
import { Segmented, btnPrimary } from "@/components/shared/ui-bits";
import { rp, toISO } from "@/lib/format";
import { cn } from "@/lib/utils";

const KINDS = [
  { value: "DP", label: "DP" },
  { value: "Cicilan", label: "Cicilan" },
  { value: "Pelunasan", label: "Pelunasan" },
];

export const PayVendorDialog = ({ vendor, onOpenChange }) => {
  const { state, actions } = useStore();
  const [f, setF] = useState({});
  const remaining = vendor ? vendor.price - vendor.paid : 0;
  useEffect(() => {
    if (vendor) {
      const kind = vendor.paid > 0 ? "Pelunasan" : "DP";
      setF({ kind, amount: kind === "DP" ? Math.round((vendor.price * 0.3) / 1e5) * 1e5 : remaining, date: toISO(new Date()), by: "A", method: "Transfer" });
    }
  }, [vendor, remaining]);

  const setKind = (kind) =>
    setF({ ...f, kind, amount: kind === "Pelunasan" ? remaining : Math.min(remaining, Math.round((vendor.price * (kind === "DP" ? 0.3 : 0.2)) / 1e5) * 1e5) });
  const submit = () => {
    if (!f.amount) return toast.error("Isi nominal pembayaran");
    if (f.amount > remaining) return toast.error(`Maksimal ${rp(remaining)} (sisa tagihan)`);
    actions.payVendor(vendor, f);
    toast.success(f.amount === remaining ? `${vendor.name} lunas!` : `${f.kind} ${rp(f.amount)} tercatat`, { description: "Masuk ke pengeluaran di Budget & Tabungan." });
    onOpenChange(null);
  };
  const { nameA, nameB } = state.profile;

  return (
    <FormDialog open={!!vendor} onOpenChange={() => onOpenChange(null)} testid="pay-vendor-dialog" title={`Bayar ${vendor?.name || ""}`} desc={vendor && `Sisa tagihan ${rp(remaining)} dari ${rp(vendor.price)}`}
      footer={<button data-testid="pay-vendor-submit" onClick={submit} className={btnPrimary}>Simpan pembayaran</button>}>
      <Segmented testid="pay-vendor-kind" options={KINDS} value={f.kind} onChange={setKind} />
      <Field label="Nominal"><MoneyInput data-testid="pay-vendor-amount" value={f.amount} onChange={(amount) => setF({ ...f, amount })} /></Field>
      <div className="space-y-1.5">
        <span className="text-xs font-semibold text-berdua-sub">Siapa yang bayar</span>
        <div className="grid grid-cols-2 gap-2">
          {[["A", nameA], ["B", nameB]].map(([k, n]) => (
            <button key={k} type="button" data-testid={`pay-vendor-by-${k}`} onClick={() => setF({ ...f, by: k })}
              className={cn("h-10 rounded-xl border text-sm font-semibold", f.by === k ? "border-berdua-rose bg-[#F3E3E1] text-berdua-rose" : "border-berdua-line text-berdua-sub")}>{n}</button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Field label="Tanggal"><input data-testid="pay-vendor-date" type="date" className={inputCls} value={f.date || ""} onChange={(e) => setF({ ...f, date: e.target.value })} /></Field>
        <Field label="Metode">
          <select data-testid="pay-vendor-method" className={inputCls} value={f.method} onChange={(e) => setF({ ...f, method: e.target.value })}>
            {METHODS.map((m) => <option key={m}>{m}</option>)}
          </select>
        </Field>
      </div>
    </FormDialog>
  );
};
