import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { FormDialog, Field, inputCls } from "@/components/shared/FormDialog";
import { btnPrimary } from "@/components/shared/ui-bits";
import { addDays, toISO } from "@/lib/format";

export const EditProfileDialog = ({ open, onOpenChange }) => {
  const { state, actions } = useStore();
  const [f, setF] = useState({});
  useEffect(() => {
    if (open) {
      const { nameA, nameB, weddingDate, hashtag } = state.profile;
      setF({ nameA, nameB, weddingDate, hashtag });
    }
  }, [open, state.profile]);
  const save = () => {
    if (!f.nameA?.trim() || !f.nameB?.trim()) return toast.error("Nama berdua wajib diisi");
    if (!f.weddingDate || f.weddingDate <= toISO(new Date())) return toast.error("Tanggal hari-H harus di masa depan");
    const tag = f.hashtag?.trim() || `#${f.nameA}${f.nameB}Forever`;
    actions.updateProfile({ nameA: f.nameA.trim(), nameB: f.nameB.trim(), weddingDate: f.weddingDate, hashtag: tag.startsWith("#") ? tag.replace(/\s+/g, "") : `#${tag.replace(/\s+/g, "")}` });
    toast.success("Profil diperbarui");
    onOpenChange(false);
  };
  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="profile-dialog" title="Edit profil berdua"
      footer={<button data-testid="profile-save-btn" onClick={save} className={btnPrimary}>Simpan</button>}>
      <div className="grid grid-cols-2 gap-2">
        <Field label="Nama kamu"><input data-testid="profile-name-a" className={inputCls} value={f.nameA || ""} onChange={(e) => setF({ ...f, nameA: e.target.value })} /></Field>
        <Field label="Nama pasangan"><input data-testid="profile-name-b" className={inputCls} value={f.nameB || ""} onChange={(e) => setF({ ...f, nameB: e.target.value })} /></Field>
      </div>
      <Field label="Tanggal hari-H"><input data-testid="profile-date" type="date" min={toISO(addDays(new Date(), 1))} className={inputCls} value={f.weddingDate || ""} onChange={(e) => setF({ ...f, weddingDate: e.target.value })} /></Field>
      <Field label="Hashtag pernikahan"><input data-testid="profile-hashtag" className={inputCls} value={f.hashtag || ""} onChange={(e) => setF({ ...f, hashtag: e.target.value })} /></Field>
      <p className="text-xs text-berdua-sub">Tenggat checklist yang sudah ada tidak berubah otomatis; pakai "Atur Ulang Rencana" untuk menyusun ulang.</p>
    </FormDialog>
  );
};
