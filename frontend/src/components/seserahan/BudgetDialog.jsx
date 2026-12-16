import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { FormDialog, Field, MoneyInput } from "@/components/shared/FormDialog";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { seserahanStats } from "@/components/seserahan/seserahanUtils";
import { jt } from "@/lib/format";

export const BudgetDialog = ({ open, onOpenChange }) => {
  const { state, actions } = useStore();
  const [v, setV] = useState(0);
  useEffect(() => { if (open) setV(state.seserahanBudget || 0); }, [open, state.seserahanBudget]);
  const s = seserahanStats(state.seserahan, v);
  const save = () => {
    actions.setSeserahanBudget(v);
    toast.success("Target seserahan disimpan");
    onOpenChange(false);
  };
  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="seserahan-budget-dialog" title="Target dana seserahan" desc="Dicatat terpisah, tidak mengubah Budget dan Tabungan."
      footer={
        <div className="flex gap-2">
          <button data-testid="seserahan-budget-match-btn" onClick={() => setV(Math.ceil(s.projected / 1e5) * 1e5)} className={btnGhost}>Samakan perkiraan</button>
          <button data-testid="seserahan-budget-save-btn" onClick={save} className={`${btnPrimary} flex-1`}>Simpan</button>
        </div>
      }>
      <Field label="Target"><MoneyInput data-testid="seserahan-budget-input" value={v} onChange={setV} /></Field>
      <p className="rounded-xl bg-berdua-cream p-3 text-xs text-berdua-sub">Perkiraan total saat ini <b className="text-berdua-ink">{jt(s.projected)}</b> ({jt(s.spent)} sudah dibelanjakan).</p>
    </FormDialog>
  );
};
