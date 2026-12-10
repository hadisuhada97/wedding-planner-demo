import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { FormDialog, Field, inputCls } from "@/components/shared/FormDialog";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { RSVP } from "@/components/tamu/GuestRow";
import { cn } from "@/lib/utils";

export const GUEST_GROUPS = ["Keluarga", "Teman", "Kantor", "Tetangga", "Lainnya"];

export const GuestDialog = ({ open, onOpenChange, guest, defaultSide }) => {
  const { state, actions } = useStore();
  const [f, setF] = useState({});
  useEffect(() => {
    if (open) setF(guest ? { group: "Teman", count: 1, phone: "", ...guest } : { name: "", side: defaultSide || "A", group: "Keluarga", count: 1, phone: "", rsvp: "pending" });
  }, [open, guest, defaultSide]);

  const save = () => {
    const names = (f.name || "").split("\n").map((n) => n.trim()).filter(Boolean);
    if (!names.length) return toast.error("Nama tamu wajib diisi");
    const data = { side: f.side, group: f.group, count: Math.max(1, Number(f.count) || 1), phone: f.phone, rsvp: f.rsvp };
    if (guest) actions.guests.update(guest.id, { ...data, name: names.join(" ") });
    else names.forEach((name) => actions.guests.add({ ...data, name }));
    toast.success(guest ? "Data tamu diperbarui" : `${names.length} tamu ditambahkan`);
    onOpenChange(false);
  };
  const remove = () => {
    actions.guests.remove(guest.id);
    toast.success("Tamu dihapus");
    onOpenChange(false);
  };
  const { nameA, nameB } = state.profile;

  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="guest-dialog" title={guest ? "Ubah tamu" : "Tambah tamu"} desc={guest ? undefined : "Bisa banyak sekaligus: satu nama per baris."}
      footer={
        <div className="flex gap-2">
          {guest && <button data-testid="guest-delete-btn" onClick={remove} className={`${btnGhost} text-[#B93838]`}>Hapus</button>}
          <button data-testid="guest-save-btn" onClick={save} className={`${btnPrimary} flex-1`}>Simpan</button>
        </div>
      }>
      <Field label={guest ? "Nama" : "Nama tamu"}>
        {guest ? (
          <input data-testid="guest-name-input" className={inputCls} value={f.name || ""} onChange={(e) => setF({ ...f, name: e.target.value })} />
        ) : (
          <textarea data-testid="guest-name-input" rows={3} className={`${inputCls} h-auto py-2.5`} value={f.name || ""} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder={"Budi Santoso\nKeluarga Ibu Ratna"} />
        )}
      </Field>
      <div className="space-y-1.5">
        <span className="text-xs font-semibold text-berdua-sub">Tamu dari pihak</span>
        <div className="grid grid-cols-2 gap-2">
          {[["A", nameA], ["B", nameB]].map(([k, n]) => (
            <button key={k} type="button" data-testid={`guest-side-${k}`} onClick={() => setF({ ...f, side: k })}
              className={cn("h-10 rounded-xl border text-sm font-semibold", f.side === k ? "border-berdua-rose bg-[#F3E3E1] text-berdua-rose" : "border-berdua-line text-berdua-sub")}>{n}</button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-[1fr_96px] gap-2">
        <Field label="Kelompok">
          <select data-testid="guest-group-select" className={inputCls} value={f.group} onChange={(e) => setF({ ...f, group: e.target.value })}>
            {GUEST_GROUPS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </Field>
        <Field label="Jumlah orang"><input data-testid="guest-count-input" type="number" min={1} className={inputCls} value={f.count ?? 1} onChange={(e) => setF({ ...f, count: e.target.value })} /></Field>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Field label="No. WhatsApp"><input data-testid="guest-phone-input" className={inputCls} value={f.phone || ""} onChange={(e) => setF({ ...f, phone: e.target.value })} placeholder="08xx" /></Field>
        <Field label="RSVP">
          <select data-testid="guest-rsvp-select" className={inputCls} value={f.rsvp} onChange={(e) => setF({ ...f, rsvp: e.target.value })}>
            {Object.entries(RSVP).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </Field>
      </div>
    </FormDialog>
  );
};
