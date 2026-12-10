import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { EVENT_TYPES } from "@/data/constants";
import { FormDialog, Field, inputCls } from "@/components/shared/FormDialog";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";

const TYPES = ["vendor", "keluarga", "tabungan", "cicilan", "lainnya"];

export const EventDialog = ({ open, onOpenChange, event, defaultDate }) => {
  const { actions } = useStore();
  const [f, setF] = useState({});
  useEffect(() => {
    if (open) setF(event ? { time: "", location: "", note: "", ...event } : { title: "", date: defaultDate, time: "", type: "vendor", location: "", note: "" });
  }, [open, event, defaultDate]);

  const save = () => {
    if (!f.title?.trim()) return toast.error("Judul agenda wajib diisi");
    if (!f.date) return toast.error("Pilih tanggal agenda");
    const data = { title: f.title.trim(), date: f.date, time: f.time, type: f.type, location: f.location, note: f.note };
    if (event) actions.events.update(event.id, data);
    else actions.events.add(data);
    toast.success(event ? "Agenda diperbarui" : "Agenda ditambahkan");
    onOpenChange(false);
  };
  const remove = () => {
    actions.events.remove(event.id);
    toast.success("Agenda dihapus");
    onOpenChange(false);
  };

  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="event-dialog" title={event ? "Ubah agenda" : "Agenda baru"} desc="Survey vendor, fitting, acara keluarga, atau pengingat lain."
      footer={
        <div className="flex gap-2">
          {event && <button data-testid="event-delete-btn" onClick={remove} className={`${btnGhost} text-[#B93838]`}>Hapus</button>}
          <button data-testid="event-save-btn" onClick={save} className={`${btnPrimary} flex-1`}>Simpan</button>
        </div>
      }>
      <Field label="Judul"><input data-testid="event-title-input" className={inputCls} value={f.title || ""} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="Misal: Fitting kebaya akad" /></Field>
      <div className="grid grid-cols-[1fr_110px] gap-2">
        <Field label="Tanggal"><input data-testid="event-date-input" type="date" className={inputCls} value={f.date || ""} onChange={(e) => setF({ ...f, date: e.target.value })} /></Field>
        <Field label="Jam"><input data-testid="event-time-input" type="time" className={inputCls} value={f.time || ""} onChange={(e) => setF({ ...f, time: e.target.value })} /></Field>
      </div>
      <Field label="Jenis">
        <select data-testid="event-type-select" className={inputCls} value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}>
          {TYPES.map((t) => <option key={t} value={t}>{EVENT_TYPES[t].label}</option>)}
        </select>
      </Field>
      <Field label="Lokasi"><input data-testid="event-location-input" className={inputCls} value={f.location || ""} onChange={(e) => setF({ ...f, location: e.target.value })} placeholder="Alamat atau nama tempat" /></Field>
      <Field label="Catatan"><input data-testid="event-note-input" className={inputCls} value={f.note || ""} onChange={(e) => setF({ ...f, note: e.target.value })} /></Field>
    </FormDialog>
  );
};
