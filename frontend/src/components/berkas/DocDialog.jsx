import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { BERKAS_GROUPS } from "@/data/berkas";
import { FormDialog, Field, inputCls } from "@/components/shared/FormDialog";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { docKey } from "@/components/berkas/berkasUtils";
import { cn } from "@/lib/utils";

// Opens for an existing doc (note editing; custom docs can be deleted) or for a new custom doc (doc === null).
export const DocDialog = ({ doc, onClose }) => {
  const { state, actions } = useStore();
  const open = doc !== undefined;
  const isNew = doc === null;
  const editable = isNew || !!doc?.custom;
  const [f, setF] = useState({});
  const [confirm, setConfirm] = useState(false);
  useEffect(() => {
    if (!open) return;
    setConfirm(false);
    const note = doc ? state.berkas.checks?.[docKey(state.berkas, doc)]?.note || "" : "";
    if (isNew) setF({ title: "", desc: "", where: "", who: "both", group: "pribadi", note: "" });
    else setF({ title: doc.title, desc: doc.desc || "", where: doc.where || "", who: doc.who, group: doc.group, note });
  }, [open, doc]); // eslint-disable-line react-hooks/exhaustive-deps

  const save = () => {
    const note = (f.note || "").trim();
    if (editable) {
      if (!f.title?.trim()) return toast.error("Nama dokumen wajib diisi");
      const data = { title: f.title.trim(), desc: f.desc.trim(), where: f.where.trim(), who: f.who, group: f.group };
      if (isNew) actions.addBerkasCustom(data);
      else {
        actions.updateBerkasCustom(doc.id, data);
        actions.setBerkasNote(docKey(state.berkas, doc), note);
      }
      toast.success(isNew ? "Dokumen ditambahkan" : "Dokumen diperbarui");
    } else {
      actions.setBerkasNote(docKey(state.berkas, doc), note);
      toast.success("Catatan disimpan");
    }
    onClose();
  };
  const remove = () => {
    if (!confirm) return setConfirm(true);
    actions.removeBerkasCustom(doc.id);
    toast.success("Dokumen dihapus");
    onClose();
  };
  const { nameA, nameB } = state.profile;

  return (
    <FormDialog open={open} onOpenChange={(o) => !o && onClose()} testid="berkas-dialog" title={isNew ? "Tambah dokumen" : editable ? "Ubah dokumen" : doc?.title} desc={editable ? "Untuk syarat tambahan dari KUA/gereja/daerah kalian." : [doc?.desc, doc?.where && `Diurus di: ${doc.where}`].filter(Boolean).join(" · ")}
      footer={
        <div className="flex gap-2">
          {doc?.custom && <button data-testid="berkas-delete-btn" onClick={remove} className={cn(btnGhost, "text-[#B93838]", confirm && "border-[#B93838] bg-[#FDF0EE]")}>{confirm ? "Yakin hapus?" : "Hapus"}</button>}
          <button data-testid="berkas-save-btn" onClick={save} className={`${btnPrimary} flex-1`}>Simpan</button>
        </div>
      }>
      {editable && (
        <>
          <Field label="Nama dokumen"><input data-testid="berkas-title-input" className={inputCls} value={f.title || ""} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="mis. Surat keterangan domisili" /></Field>
          <Field label="Keterangan"><input data-testid="berkas-desc-input" className={inputCls} value={f.desc || ""} onChange={(e) => setF({ ...f, desc: e.target.value })} placeholder="mis. Fotokopi 2 lembar" /></Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Diurus di"><input data-testid="berkas-where-input" className={inputCls} value={f.where || ""} onChange={(e) => setF({ ...f, where: e.target.value })} placeholder="Kelurahan" /></Field>
            <Field label="Kelompok">
              <select data-testid="berkas-group-select" className={inputCls} value={f.group} onChange={(e) => setF({ ...f, group: e.target.value })}>
                {BERKAS_GROUPS.map((g) => <option key={g.key} value={g.key}>{g.label}</option>)}
              </select>
            </Field>
          </div>
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-berdua-sub">Dibutuhkan oleh</span>
            <div className="grid grid-cols-2 gap-2">
              {[["both", `${nameA} & ${nameB} masing-masing`], ["joint", "Satu untuk berdua"]].map(([k, l]) => (
                <button key={k} type="button" data-testid={`berkas-who-${k}`} onClick={() => setF({ ...f, who: k })}
                  className={cn("min-h-10 rounded-xl border px-2 py-2 text-xs font-semibold", f.who === k ? "border-berdua-rose bg-[#F3E3E1] text-berdua-rose" : "border-berdua-line text-berdua-sub")}>{l}</button>
              ))}
            </div>
          </div>
        </>
      )}
      {!isNew && (
        <Field label="Catatan">
          <textarea data-testid="berkas-note-input" rows={3} className={`${inputCls} h-auto py-2.5`} value={f.note || ""} onChange={(e) => setF({ ...f, note: e.target.value })} placeholder="mis. Sudah dilegalisir, tinggal ambil hari Jumat" />
        </Field>
      )}
    </FormDialog>
  );
};
