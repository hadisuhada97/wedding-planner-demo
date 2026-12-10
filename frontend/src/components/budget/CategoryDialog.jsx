import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { COLORS } from "@/data/constants";
import { FormDialog, Field, MoneyInput, inputCls } from "@/components/shared/FormDialog";
import { ICONS } from "@/components/shared/icons";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { cn } from "@/lib/utils";

const ICON_KEYS = ["venue", "utensils", "flower", "camera", "shirt", "clipboard", "receipt", "mic", "tent", "gift", "gem", "car", "file", "plane", "shield", "tag"];

export const CategoryDialog = ({ open, onOpenChange, category }) => {
  const { actions } = useStore();
  const [f, setF] = useState({ name: "", budget: 0, icon: "tag", color: "rose" });
  useEffect(() => {
    if (open) setF(category ? { name: category.name, budget: category.budget, icon: category.icon, color: category.color } : { name: "", budget: 0, icon: "tag", color: "rose" });
  }, [open, category]);

  const save = () => {
    if (!f.name.trim()) return toast.error("Nama pos wajib diisi");
    if (category) actions.categories.update(category.id, { ...f, name: f.name.trim() });
    else actions.categories.add({ ...f, name: f.name.trim() });
    toast.success(category ? "Pos budget diperbarui" : "Pos budget ditambahkan");
    onOpenChange(false);
  };
  const remove = () => {
    actions.categories.remove(category.id);
    toast.success("Pos budget dihapus");
    onOpenChange(false);
  };

  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="category-dialog" title={category ? "Ubah pos budget" : "Pos budget baru"}
      footer={
        <div className="flex gap-2">
          {category && <button data-testid="category-delete-btn" onClick={remove} className={`${btnGhost} text-[#B93838]`}>Hapus</button>}
          <button data-testid="category-save-btn" onClick={save} className={`${btnPrimary} flex-1`}>Simpan</button>
        </div>
      }>
      <Field label="Nama pos"><input data-testid="category-name-input" className={inputCls} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Misal: Henna & Nail Art" /></Field>
      <Field label="Alokasi budget"><MoneyInput data-testid="category-budget-input" value={f.budget} onChange={(budget) => setF({ ...f, budget })} /></Field>
      <Field label="Ikon">
        <div className="grid grid-cols-8 gap-1.5">
          {ICON_KEYS.map((k) => {
            const I = ICONS[k];
            return (
              <button key={k} type="button" data-testid={`category-icon-${k}`} onClick={() => setF({ ...f, icon: k })}
                className={cn("grid h-9 place-items-center rounded-lg border", f.icon === k ? "border-berdua-rose bg-[#F3E3E1] text-berdua-rose" : "border-berdua-line text-berdua-sub")}>
                <I className="h-4 w-4" />
              </button>
            );
          })}
        </div>
      </Field>
      <Field label="Warna">
        <div className="flex gap-2">
          {Object.entries(COLORS).map(([k, c]) => (
            <button key={k} type="button" data-testid={`category-color-${k}`} onClick={() => setF({ ...f, color: k })}
              className={cn("h-8 w-8 rounded-full border-2", f.color === k ? "border-berdua-ink" : "border-transparent")} style={{ background: c.fg }} />
          ))}
        </div>
      </Field>
    </FormDialog>
  );
};
