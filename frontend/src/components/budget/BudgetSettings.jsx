import { useState } from "react";
import { toast } from "sonner";
import { Slider } from "@/components/ui/slider";
import { useStore } from "@/store/AppStore";
import { Card, btnPrimary } from "@/components/shared/ui-bits";
import { Field, MoneyInput } from "@/components/shared/FormDialog";
import { rp } from "@/lib/format";

export const BudgetSettings = () => {
  const { state, actions, d } = useStore();
  const { nameA, nameB, shareA } = state.profile;
  const [total, setTotal] = useState(d.target);
  const apply = () => {
    if (total < 1e6) return toast.error("Total minimal Rp 1.000.000");
    actions.redistribute(total);
    toast.success("Budget per pos disesuaikan otomatis");
  };
  return (
    <div className="space-y-4" data-testid="budget-settings">
      <Card>
        <h3 className="font-display text-lg font-semibold text-berdua-ink">Pembagian kontribusi</h3>
        <p className="text-xs text-berdua-sub">Geser untuk mengatur porsi tabungan bulanan masing-masing.</p>
        <div className="mt-4 flex justify-between text-sm font-semibold text-berdua-ink">
          <span>{nameA} · {shareA}%</span><span>{nameB} · {100 - shareA}%</span>
        </div>
        <Slider data-testid="settings-share-slider" className="my-4" value={[shareA]} min={10} max={90} step={1} onValueChange={([v]) => actions.updateProfile({ shareA: v })} />
        <p className="text-xs text-berdua-sub">{nameA} {rp(d.perA)}/bln · {nameB} {rp(d.perB)}/bln</p>
      </Card>
      <Card>
        <h3 className="font-display text-lg font-semibold text-berdua-ink">Ubah total budget</h3>
        <p className="text-xs text-berdua-sub">Semua pos dibagi ulang secara proporsional.</p>
        <Field label="Total budget baru" className="mt-3"><MoneyInput data-testid="settings-total-input" value={total} onChange={setTotal} /></Field>
        <button data-testid="settings-total-apply" onClick={apply} className={`${btnPrimary} mt-3 w-full`}>Terapkan</button>
      </Card>
    </div>
  );
};
