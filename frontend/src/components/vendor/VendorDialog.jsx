import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { FormDialog, Field, MoneyInput, inputCls } from "@/components/shared/FormDialog";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { uid } from "@/lib/format";
import { isChosen } from "@/components/vendor/vendorUtils";

const empty = (categoryId) => ({ name: "", categoryId, price: 0, status: "kandidat", contact: "", note: "" });

export const VendorDialog = ({ open, onOpenChange, vendor }) => {
  const { state, actions } = useStore();
  const [f, setF] = useState(empty("venue"));
  useEffect(() => {
    if (open) setF(vendor ? { ...empty(), ...vendor, status: vendor.status || "dipilih" } : empty(state.categories[0]?.id));
  }, [open, vendor, state.categories]);

  const save = () => {
    if (!f.name.trim()) return toast.error("Nama vendor wajib diisi");
    if (!f.price) return toast.error("Isi harga hasil survei");
    const current = f.status === "dipilih" && state.vendors.find((x) => x.id !== vendor?.id && x.categoryId === f.categoryId && isChosen(x));
    if (current?.paid > 0) return toast.error(`${current.name} sudah dipilih dan dibayar`, { description: "Simpan sebagai kandidat dulu." });
    const data = { name: f.name.trim(), categoryId: f.categoryId, price: f.price, contact: f.contact, note: f.note, status: "kandidat" };
    const id = vendor?.id || uid();
    if (vendor) actions.vendors.update(id, data);
    else actions.vendors.add({ id, ...data, paid: 0 });
    if (f.status === "dipilih") actions.chooseVendor({ id, categoryId: f.categoryId });
    toast.success(vendor ? "Vendor diperbarui" : "Vendor ditambahkan");
    onOpenChange(false);
  };
  const remove = () => {
    actions.vendors.remove(vendor.id);
    toast.success("Vendor dihapus", { description: vendor.paid > 0 ? "Riwayat pembayaran tetap ada di Tabungan." : undefined });
    onOpenChange(false);
  };

  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="vendor-dialog" title={vendor ? "Ubah vendor" : "Tambah vendor"} desc="Catat harga hasil survei untuk dibandingkan."
      footer={
        <div className="flex gap-2">
          {vendor && <button data-testid="vendor-delete-btn" onClick={remove} className={`${btnGhost} text-[#B93838]`}>Hapus</button>}
          <button data-testid="vendor-save-btn" onClick={save} className={`${btnPrimary} flex-1`}>Simpan</button>
        </div>
      }>
      <Field label="Nama vendor"><input data-testid="vendor-name-input" className={inputCls} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Misal: Sari Rasa Catering" /></Field>
      <Field label="Kategori">
        <select data-testid="vendor-category-select" className={inputCls} value={f.categoryId} onChange={(e) => setF({ ...f, categoryId: e.target.value })}>
          {state.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </Field>
      <Field label="Harga penawaran"><MoneyInput data-testid="vendor-price-input" value={f.price} onChange={(price) => setF({ ...f, price })} /></Field>
      <Field label="Status">
        <select data-testid="vendor-status-select" className={inputCls} value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}>
          <option value="kandidat">Kandidat (masih banding harga)</option>
          <option value="dipilih">Dipilih / sudah deal</option>
        </select>
      </Field>
      <div className="grid grid-cols-2 gap-2">
        <Field label="Kontak"><input data-testid="vendor-contact-input" className={inputCls} value={f.contact || ""} onChange={(e) => setF({ ...f, contact: e.target.value })} placeholder="08xx" /></Field>
        <Field label="Catatan"><input data-testid="vendor-note-input" className={inputCls} value={f.note || ""} onChange={(e) => setF({ ...f, note: e.target.value })} placeholder="Paket, kapasitas…" /></Field>
      </div>
    </FormDialog>
  );
};
