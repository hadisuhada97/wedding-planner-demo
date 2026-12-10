import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { Card, SectionTitle, btnPrimary } from "@/components/shared/ui-bits";
import { FormDialog, Field, MoneyInput, inputCls } from "@/components/shared/FormDialog";
import { IconTile } from "@/components/shared/icons";
import { rp } from "@/lib/format";

const AddInstallment = ({ open, onOpenChange }) => {
  const { state, actions } = useStore();
  const [f, setF] = useState({ name: "", amount: 0, day: 10, categoryId: "venue" });
  const save = () => {
    if (!f.name.trim() || !f.amount) return toast.error("Isi nama dan nominal cicilan");
    actions.installments.add({ ...f, name: f.name.trim(), day: Math.min(28, Math.max(1, Number(f.day) || 1)), paidMonths: [] });
    toast.success("Cicilan ditambahkan");
    setF({ name: "", amount: 0, day: 10, categoryId: "venue" });
    onOpenChange(false);
  };
  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="installment-dialog" title="Cicilan baru"
      footer={<button data-testid="installment-save-btn" onClick={save} className={btnPrimary}>Simpan cicilan</button>}>
      <Field label="Nama cicilan"><input data-testid="installment-name-input" className={inputCls} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Misal: Termin dekorasi" /></Field>
      <Field label="Nominal per bulan"><MoneyInput data-testid="installment-amount-input" value={f.amount} onChange={(amount) => setF({ ...f, amount })} /></Field>
      <div className="grid grid-cols-[90px_1fr] gap-2">
        <Field label="Tanggal"><input data-testid="installment-day-input" type="number" min={1} max={28} className={inputCls} value={f.day} onChange={(e) => setF({ ...f, day: e.target.value })} /></Field>
        <Field label="Pos budget">
          <select data-testid="installment-category-select" className={inputCls} value={f.categoryId} onChange={(e) => setF({ ...f, categoryId: e.target.value })}>
            {state.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </Field>
      </div>
    </FormDialog>
  );
};

export const InstallmentList = () => {
  const { state, actions, d } = useStore();
  const [open, setOpen] = useState(false);
  const catOf = (id) => state.categories.find((c) => c.id === id);
  return (
    <div className="space-y-2.5" data-testid="installment-list">
      <SectionTitle title="Cicilan bulan ini" right={<button data-testid="installment-add-btn" onClick={() => setOpen(true)} className="flex items-center gap-1 font-semibold text-berdua-rose"><Plus className="h-3.5 w-3.5" />Tambah</button>} />
      <Card className="divide-y divide-berdua-line/70 p-0">
        {state.installments.length === 0 && <p className="p-4 text-sm text-berdua-sub">Belum ada cicilan.</p>}
        {state.installments.map((i) => {
          const paid = i.paidMonths.includes(d.monthKey);
          const c = catOf(i.categoryId);
          return (
            <div key={i.id} className="flex items-center gap-3 p-3.5" data-testid={`installment-${i.id}`}>
              <IconTile icon={c?.icon || "tag"} color={c?.color || "rose"} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-berdua-ink">{i.name}</p>
                <p className="text-xs text-berdua-sub">{rp(i.amount)} / bulan · tgl {i.day}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${paid ? "bg-[#EBF4EC] text-[#2A5B32]" : "bg-[#FBF3DC] text-[#705315]"}`}>{paid ? "Lunas" : "Belum"}</span>
                {!paid && (
                  <button data-testid={`installment-pay-${i.id}`} onClick={() => { actions.payInstallment(i, d.monthKey); toast.success(`${i.name} dibayar · ${rp(i.amount)}`); }}
                    className="rounded-full bg-berdua-rose px-3 py-1 text-xs font-semibold text-white hover:bg-[#7a3e42]">Bayar</button>
                )}
              </div>
              <button data-testid={`installment-delete-${i.id}`} onClick={() => actions.installments.remove(i.id)} className="text-berdua-sub hover:text-[#B93838]" aria-label="Hapus cicilan"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          );
        })}
      </Card>
      <AddInstallment open={open} onOpenChange={setOpen} />
    </div>
  );
};
