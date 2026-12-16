import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { SESERAHAN_GROUPS, SESERAHAN_KINDS } from "@/data/constants";
import { FormDialog, Field, MoneyInput, inputCls } from "@/components/shared/FormDialog";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { cn } from "@/lib/utils";

export const ItemDialog = ({ open, onOpenChange, item, defaultKind }) => {
  const { state, actions } = useStore();
  const [f, setF] = useState({});
  useEffect(() => {
    if (open) setF(item ? { ...item } : { name: "", kind: defaultKind || "seserahan", category: "Busana", qty: 1, estimate: 0, note: "" });
  }, [open, item, defaultKind]);
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v }));

  const save = () => {
    if (!f.name?.trim()) return toast.error("Nama barang wajib diisi");
    const data = { name: f.name.trim(), kind: f.kind, category: f.category, qty: Math.max(1, Number(f.qty) || 1), estimate: Number(f.estimate) || 0, note: f.note || "" };
    if (item?.bought) Object.assign(data, { price: Number(f.price) || 0, by: f.by, store: f.store || "" });
    if (item) actions.seserahan.update(item.id, data);
    else actions.seserahan.add({ ...data, bought: false, price: 0, by: "A", store: "", boughtDate: null, packed: false });
    toast.success(item ? "Barang diperbarui" : `${data.name} ditambahkan`);
    onOpenChange(false);
  };
  const remove = () => {
    actions.seserahan.remove(item.id);
    toast.success("Barang dihapus");
    onOpenChange(false);
  };
  const { nameA, nameB } = state.profile;

  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="seserahan-dialog" title={item ? "Ubah barang" : "Tambah barang"}
      footer={
        <div className="flex gap-2">
          {item && <button data-testid="seserahan-delete-btn" onClick={remove} className={`${btnGhost} text-[#B93838]`}>Hapus</button>}
          <button data-testid="seserahan-save-btn" onClick={save} className={`${btnPrimary} flex-1`}>Simpan</button>
        </div>
      }>
      <Field label="Nama barang">
        <input data-testid="seserahan-name-input" className={inputCls} value={f.name || ""} onChange={(e) => set("name")(e.target.value)} placeholder="mis. Tas kulit" />
      </Field>
      <div className="grid grid-cols-2 gap-2">
        {Object.entries(SESERAHAN_KINDS).map(([k, v]) => (
          <button key={k} type="button" data-testid={`seserahan-kind-${k}`} onClick={() => set("kind")(k)}
            className={cn("h-10 rounded-xl border text-sm font-semibold", f.kind === k ? "border-berdua-rose bg-[#F3E3E1] text-berdua-rose" : "border-berdua-line text-berdua-sub")}>{v.label}</button>
        ))}
      </div>
      <div className="grid grid-cols-[1fr_88px] gap-2">
        <Field label="Kelompok">
          <select data-testid="seserahan-category-select" className={inputCls} value={f.category} onChange={(e) => set("category")(e.target.value)}>
            {SESERAHAN_GROUPS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </Field>
        <Field label="Jumlah"><input data-testid="seserahan-qty-input" type="number" min={1} className={inputCls} value={f.qty ?? 1} onChange={(e) => set("qty")(e.target.value)} /></Field>
      </div>
      <Field label="Perkiraan harga total"><MoneyInput data-testid="seserahan-estimate-input" value={f.estimate} onChange={set("estimate")} /></Field>
      {item?.bought && (
        <div className="space-y-3 rounded-2xl bg-berdua-cream p-3">
          <p className="text-xs font-semibold text-berdua-rose">Sudah dibeli</p>
          <Field label="Harga beli total"><MoneyInput data-testid="seserahan-price-input" value={f.price} onChange={set("price")} /></Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Dibeli oleh">
              <select data-testid="seserahan-by-select" className={inputCls} value={f.by} onChange={(e) => set("by")(e.target.value)}>
                <option value="A">{nameA}</option><option value="B">{nameB}</option>
              </select>
            </Field>
            <Field label="Toko"><input data-testid="seserahan-store-input" className={inputCls} value={f.store || ""} onChange={(e) => set("store")(e.target.value)} /></Field>
          </div>
        </div>
      )}
      <Field label="Catatan (warna, ukuran, merek)">
        <input data-testid="seserahan-note-input" className={inputCls} value={f.note || ""} onChange={(e) => set("note")(e.target.value)} placeholder="mis. ukuran 38, warna nude" />
      </Field>
    </FormDialog>
  );
};
