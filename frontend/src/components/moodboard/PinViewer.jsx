import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Download, Heart, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useStore } from "@/store/AppStore";
import { Field, inputCls } from "@/components/shared/FormDialog";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { MOOD_CATS, catTitle, usePinSrc } from "@/components/moodboard/moodUtils";
import { deleteImage } from "@/lib/imageStore";
import { cn } from "@/lib/utils";

export const PinViewer = ({ list, index, onIndex }) => {
  const { actions } = useStore();
  const pin = index != null ? list[index] : null;
  const src = usePinSrc(pin);
  const [f, setF] = useState({ caption: "", konsepKey: "umum" });
  const [confirm, setConfirm] = useState(false);
  useEffect(() => {
    if (pin) setF({ caption: pin.caption || "", konsepKey: pin.konsepKey || "umum" });
    setConfirm(false);
  }, [pin?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!pin) return null;
  const close = () => onIndex(null);
  const save = () => {
    actions.moodboard.update(pin.id, { caption: f.caption.trim(), konsepKey: f.konsepKey });
    toast.success("Foto diperbarui");
    close();
  };
  const remove = async () => {
    if (!confirm) return setConfirm(true);
    actions.moodboard.remove(pin.id);
    if (pin.imgId) await deleteImage(pin.imgId).catch(() => {});
    toast.success("Foto dihapus");
    close();
  };
  const go = (d) => onIndex((index + d + list.length) % list.length);
  return (
    <Dialog open onOpenChange={(o) => !o && close()}>
      <DialogContent data-testid="mood-viewer" className="max-h-[92vh] w-[calc(100%-2rem)] max-w-[420px] overflow-y-auto rounded-[24px] border-berdua-line bg-white p-4">
        <DialogTitle className="pr-8 font-display text-lg font-semibold text-berdua-ink">{catTitle(pin.konsepKey)}</DialogTitle>
        <DialogDescription className="sr-only">Detail foto inspirasi</DialogDescription>
        <div className="relative overflow-hidden rounded-2xl bg-berdua-soft">
          {src && <img src={src} alt={pin.caption || "Inspirasi"} className="mx-auto max-h-[52vh] w-full object-contain" data-testid="mood-viewer-img" />}
          {list.length > 1 && (
            <>
              <button data-testid="mood-viewer-prev" onClick={() => go(-1)} aria-label="Sebelumnya" className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-berdua-ink shadow"><ChevronLeft className="h-4 w-4" /></button>
              <button data-testid="mood-viewer-next" onClick={() => go(1)} aria-label="Berikutnya" className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-berdua-ink shadow"><ChevronRight className="h-4 w-4" /></button>
            </>
          )}
          <span className="absolute bottom-2 left-2 rounded-full bg-black/45 px-2 py-0.5 text-[11px] font-semibold text-white" data-testid="mood-viewer-pos">{index + 1}/{list.length}</span>
        </div>
        <div className="flex gap-2">
          <button data-testid="mood-viewer-fav" onClick={() => actions.moodboard.update(pin.id, { fav: !pin.fav })}
            className={cn(btnGhost, "flex-1 px-3", pin.fav && "border-berdua-rose bg-[#F3E3E1] text-berdua-rose")}>
            <Heart className="h-4 w-4" fill={pin.fav ? "currentColor" : "none"} /> {pin.fav ? "Favorit" : "Jadikan favorit"}
          </button>
          {src && <a data-testid="mood-viewer-download" href={src} download={`inspirasi-${pin.id}.jpg`} target="_blank" rel="noreferrer" className={cn(btnGhost, "w-11 px-0")} aria-label="Unduh"><Download className="h-4 w-4" /></a>}
        </div>
        <Field label="Kategori konsep">
          <select data-testid="mood-viewer-cat-select" className={inputCls} value={f.konsepKey} onChange={(e) => setF({ ...f, konsepKey: e.target.value })}>
            {MOOD_CATS.map((c) => <option key={c.key} value={c.key}>{c.title}</option>)}
          </select>
        </Field>
        <Field label="Keterangan">
          <input data-testid="mood-viewer-caption-input" className={inputCls} value={f.caption} onChange={(e) => setF({ ...f, caption: e.target.value })} placeholder="Apa yang kalian suka dari foto ini?" />
        </Field>
        <div className="flex gap-2">
          <button data-testid="mood-viewer-delete" onClick={remove} className={cn(btnGhost, "text-[#B93838]", confirm && "border-[#B93838] bg-[#FDF0EE]")}>
            <Trash2 className="h-4 w-4" /> {confirm ? "Yakin hapus?" : "Hapus"}
          </button>
          <button data-testid="mood-viewer-save" onClick={save} className={`${btnPrimary} flex-1`}>Simpan</button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
