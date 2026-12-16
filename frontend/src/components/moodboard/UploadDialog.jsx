import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { FormDialog, Field, inputCls } from "@/components/shared/FormDialog";
import { btnPrimary } from "@/components/shared/ui-bits";
import { MOOD_CATS } from "@/components/moodboard/moodUtils";
import { compressImage, putImage } from "@/lib/imageStore";
import { uid } from "@/lib/format";

const MAX_MB = 20;

export const UploadDialog = ({ files, onClose, defaultCat }) => {
  const { actions } = useStore();
  const [cat, setCat] = useState("umum");
  const [caption, setCaption] = useState("");
  const [previews, setPreviews] = useState([]);
  const [progress, setProgress] = useState(null);
  useEffect(() => {
    if (!files) return undefined;
    setCat(defaultCat || "umum");
    setCaption("");
    setProgress(null);
    const urls = files.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
    return () => urls.forEach((u) => URL.revokeObjectURL(u));
  }, [files, defaultCat]);

  const save = async () => {
    let ok = 0;
    const failed = [];
    const added = [];
    for (let i = 0; i < files.length; i += 1) {
      setProgress({ done: i, total: files.length });
      const file = files[i];
      try {
        if (file.size > MAX_MB * 1e6) throw new Error("too big");
        const { dataUrl, w, h } = await compressImage(file);
        const imgId = uid();
        await putImage(imgId, dataUrl);
        added.push({ imgId, konsepKey: cat, caption: caption.trim(), fav: false, ratio: `${w} / ${h}`, createdAt: new Date().toISOString() });
        ok += 1;
      } catch {
        failed.push(file.name);
      }
    }
    // add() prepends, so add in reverse to keep the picked order on the board
    added.reverse().forEach((pin) => actions.moodboard.add(pin));
    setProgress({ done: files.length, total: files.length });
    if (ok) toast.success(`${ok} foto ditambahkan ke Mood Board`);
    if (failed.length) toast.error(`${failed.length} foto gagal diproses`, { description: `Pastikan format JPG/PNG/WebP dan maks ${MAX_MB} MB.` });
    onClose();
  };

  const busy = progress && progress.done < progress.total;
  return (
    <FormDialog open={!!files} onOpenChange={(o) => !o && !busy && onClose()} testid="mood-upload-dialog" title="Tambah inspirasi" desc="Foto dikecilkan otomatis lalu disimpan di browser ini."
      footer={
        <div className="space-y-2">
          {progress && (
            <div data-testid="mood-upload-progress">
              <div className="h-1.5 overflow-hidden rounded-full bg-[#F1E7E0]">
                <div className="h-full rounded-full bg-berdua-rose transition-[width] duration-300" style={{ width: `${(progress.done / progress.total) * 100}%` }} />
              </div>
              <p className="mt-1 text-center text-[11px] text-berdua-sub">Memproses {Math.min(progress.done + 1, progress.total)}/{progress.total} foto…</p>
            </div>
          )}
          <button data-testid="mood-upload-save-btn" disabled={busy} onClick={save} className={`${btnPrimary} w-full`}>Simpan {files?.length || ""} foto</button>
        </div>
      }>
      <div className="grid grid-cols-4 gap-1.5" data-testid="mood-upload-previews">
        {previews.map((u) => <img key={u} src={u} alt="" className="aspect-square w-full rounded-xl object-cover" />)}
      </div>
      <Field label="Kategori konsep">
        <select data-testid="mood-upload-cat-select" className={inputCls} value={cat} onChange={(e) => setCat(e.target.value)}>
          {MOOD_CATS.map((c) => <option key={c.key} value={c.key}>{c.title}</option>)}
        </select>
      </Field>
      <Field label="Keterangan (opsional)">
        <input data-testid="mood-upload-caption-input" className={inputCls} value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="mis. Suka warna bunganya" />
      </Field>
    </FormDialog>
  );
};
