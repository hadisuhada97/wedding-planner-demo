import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { RUNDOWN_SESSIONS } from "@/data/constants";
import { FormDialog, Field, inputCls } from "@/components/shared/FormDialog";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { fromMin, toMin } from "@/lib/time";

export const RundownDialog = ({ open, onOpenChange, item, defaultSession }) => {
  const { state, actions } = useStore();
  const [f, setF] = useState({});
  useEffect(() => {
    if (open) setF(item ? { ...item } : { session: defaultSession || "Resepsi", time: "15:00", duration: 15, title: "", pic: "", location: "", note: "" });
  }, [open, item, defaultSession]);

  const save = () => {
    if (!f.title?.trim()) return toast.error("Nama acara wajib diisi");
    if (!f.time) return toast.error("Isi jam mulai");
    const data = { session: f.session, time: f.time, duration: Math.max(5, Number(f.duration) || 5), title: f.title.trim(), pic: f.pic, location: f.location, note: f.note };
    if (item) actions.rundown.update(item.id, data);
    else actions.rundown.add(data);
    toast.success(item ? "Acara diperbarui" : "Acara ditambahkan ke rundown");
    onOpenChange(false);
  };
  const remove = () => {
    actions.rundown.remove(item.id);
    toast.success("Acara dihapus dari rundown");
    onOpenChange(false);
  };
  const shiftFromHere = (mins) => {
    const start = toMin(item.time);
    state.rundown.filter((r) => toMin(r.time) >= start).forEach((r) => actions.rundown.update(r.id, { time: fromMin(toMin(r.time) + mins) }));
    toast.success(`Acara ini & setelahnya digeser ${mins > 0 ? "+" : ""}${mins} menit`);
    onOpenChange(false);
  };

  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="rundown-dialog" title={item ? "Ubah acara" : "Tambah acara"}
      footer={
        <div className="space-y-2">
          {item && (
            <div className="grid grid-cols-2 gap-2">
              <button data-testid="rundown-shift-minus" onClick={() => shiftFromHere(-15)} className={`${btnGhost} h-9 text-xs`}>Majukan 15 menit</button>
              <button data-testid="rundown-shift-plus" onClick={() => shiftFromHere(15)} className={`${btnGhost} h-9 text-xs`}>Mundurkan 15 menit</button>
              <p className="col-span-2 text-center text-[11px] text-berdua-sub">Menggeser acara ini dan semua acara setelahnya.</p>
            </div>
          )}
          <div className="flex gap-2">
            {item && <button data-testid="rundown-delete-btn" onClick={remove} className={`${btnGhost} text-[#B93838]`}>Hapus</button>}
            <button data-testid="rundown-save-btn" onClick={save} className={`${btnPrimary} flex-1`}>Simpan</button>
          </div>
        </div>
      }>
      <Field label="Nama acara"><input data-testid="rundown-title-input" className={inputCls} value={f.title || ""} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="Misal: Hiburan musik akustik" /></Field>
      <div className="grid grid-cols-3 gap-2">
        <Field label="Sesi">
          <select data-testid="rundown-session-select" className={inputCls} value={f.session} onChange={(e) => setF({ ...f, session: e.target.value })}>
            {RUNDOWN_SESSIONS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Mulai"><input data-testid="rundown-time-input" type="time" className={inputCls} value={f.time || ""} onChange={(e) => setF({ ...f, time: e.target.value })} /></Field>
        <Field label="Durasi (mnt)"><input data-testid="rundown-duration-input" type="number" min={5} step={5} className={inputCls} value={f.duration ?? 15} onChange={(e) => setF({ ...f, duration: e.target.value })} /></Field>
      </div>
      <Field label="Penanggung jawab (PIC)"><input data-testid="rundown-pic-input" className={inputCls} value={f.pic || ""} onChange={(e) => setF({ ...f, pic: e.target.value })} placeholder="Misal: MC Bang Reza" /></Field>
      <Field label="Lokasi"><input data-testid="rundown-location-input" className={inputCls} value={f.location || ""} onChange={(e) => setF({ ...f, location: e.target.value })} placeholder="Misal: Ballroom" /></Field>
    </FormDialog>
  );
};
