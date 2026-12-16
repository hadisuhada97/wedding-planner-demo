import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Image as ImageIcon, Lightbulb, Store } from "lucide-react";
import { PinThumb } from "@/components/moodboard/PinThumb";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { FormDialog, Field, inputCls } from "@/components/shared/FormDialog";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { KONSEP_TIPS, KONSEP_VENDOR, PALETTES } from "@/components/konsep/konsepMeta";
import { jt } from "@/lib/format";
import { cn } from "@/lib/utils";

export const KonsepDialog = ({ def: openDef, onOpenChange }) => {
  const { state, actions } = useStore();
  const navigate = useNavigate();
  const [f, setF] = useState({ choice: "", custom: "", note: "", status: "fix" });
  const [def, setDef] = useState(null); // keeps content during the close animation
  useEffect(() => {
    if (!openDef) return;
    setDef(openDef);
    const v = state.konsep?.[openDef.key] || {};
    const choice = v.choice || "";
    setF({ choice, custom: choice && !openDef.options.includes(choice) ? choice : "", note: v.note || "", status: v.status || "fix" });
  }, [openDef]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!def) return null;
  const current = state.konsep?.[def.key];
  const isCustom = !!f.custom;
  const vendorCat = KONSEP_VENDOR[def.key];
  const cat = vendorCat && state.categories.find((c) => c.id === vendorCat);
  const pins = (state.moodboard || []).filter((p) => p.konsepKey === def.key);
  const vendorCount = vendorCat ? state.vendors.filter((v) => v.categoryId === vendorCat).length : 0;

  const save = () => {
    if (!f.choice.trim()) return toast.error("Pilih salah satu saran atau tulis pilihan sendiri");
    actions.setKonsep(def.key, { choice: f.choice.trim(), note: f.note.trim(), status: f.status });
    toast.success(`${def.title}: ${f.choice.trim()}`);
    onOpenChange(null);
  };
  const clear = () => {
    actions.clearKonsep(def.key);
    toast.success(`${def.title} dikosongkan`);
    onOpenChange(null);
  };

  return (
    <FormDialog open={!!openDef} onOpenChange={(o) => !o && onOpenChange(null)} testid="konsep-dialog" title={def.title} desc="Pilih dari saran Berdua atau tulis versi kalian sendiri."
      footer={
        <div className="flex gap-2">
          {current?.choice && <button data-testid="konsep-clear-btn" onClick={clear} className={`${btnGhost} text-[#B93838]`}>Kosongkan</button>}
          <button data-testid="konsep-save-btn" onClick={save} className={`${btnPrimary} flex-1`}>Simpan</button>
        </div>
      }>
      <div className="flex gap-2 rounded-2xl bg-[#ECE5F1] p-3 text-xs leading-relaxed text-[#4E3D63]" data-testid="konsep-tip">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" /> {KONSEP_TIPS[def.key]}
      </div>
      <div className="space-y-1.5">
        <span className="text-xs font-semibold text-berdua-sub">Saran</span>
        <div className="flex flex-wrap gap-2" data-testid="konsep-options">
          {def.options.map((o, i) => (
            <button key={o} type="button" data-testid={`konsep-option-${i}`} onClick={() => setF({ ...f, choice: o, custom: "" })}
              className={cn("flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors", !isCustom && f.choice === o ? "border-berdua-rose bg-[#F3E3E1] text-berdua-rose" : "border-berdua-line bg-white text-berdua-ink hover:bg-berdua-soft")}>
              {PALETTES[o] && <span className="flex -space-x-1">{PALETTES[o].map((c) => <span key={c} className="h-3 w-3 rounded-full ring-1 ring-white" style={{ background: c }} />)}</span>}
              {o}
            </button>
          ))}
        </div>
      </div>
      <Field label="Atau tulis sendiri">
        <input data-testid="konsep-custom-input" className={cn(inputCls, isCustom && "border-berdua-rose")} value={f.custom} onChange={(e) => setF({ ...f, custom: e.target.value, choice: e.target.value })} placeholder="mis. Perpaduan Jawa & Minang" />
      </Field>
      <Field label="Catatan">
        <textarea data-testid="konsep-note-input" rows={2} className={`${inputCls} h-auto py-2.5`} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} placeholder="Detail, referensi, atau hal yang masih dipertimbangkan" />
      </Field>
      <div className="space-y-1.5">
        <span className="text-xs font-semibold text-berdua-sub">Status</span>
        <div className="grid grid-cols-2 gap-2">
          {[["diskusi", "Masih diskusi"], ["fix", "Sudah fix berdua"]].map(([k, l]) => (
            <button key={k} type="button" data-testid={`konsep-status-opt-${k}`} onClick={() => setF({ ...f, status: k })}
              className={cn("h-10 rounded-xl border text-sm font-semibold", f.status === k ? "border-berdua-rose bg-[#F3E3E1] text-berdua-rose" : "border-berdua-line text-berdua-sub")}>{l}</button>
          ))}
        </div>
      </div>
      <button type="button" data-testid="konsep-mood-link" onClick={() => { onOpenChange(null); navigate(`/app/fitur/moodboard?k=${def.key}`); }}
        className="flex w-full items-center gap-3 rounded-2xl border border-berdua-line p-3 text-left hover:bg-berdua-soft">
        <ImageIcon className="h-4 w-4 shrink-0 text-[#3F5F7F]" />
        <span className="min-w-0 flex-1 text-xs text-berdua-sub">
          <b className="block text-sm text-berdua-ink">Mood Board</b>
          {pins.length ? `${pins.length} foto inspirasi` : "Belum ada foto, tambahkan inspirasi"}
        </span>
        {pins.slice(0, 3).map((p) => <PinThumb key={p.id} pin={p} className="h-10 w-10" />)}
      </button>
      {cat && (
        <button type="button" data-testid="konsep-vendor-link" onClick={() => { onOpenChange(null); navigate("/app/fitur/vendor"); }}
          className="flex w-full items-center gap-3 rounded-2xl border border-berdua-line p-3 text-left hover:bg-berdua-soft">
          <Store className="h-4 w-4 shrink-0 text-[#8B6A3E]" />
          <span className="min-w-0 flex-1 text-xs text-berdua-sub">
            <b className="block text-sm text-berdua-ink">Vendor {cat.name}</b>
            {vendorCount} vendor tersimpan · budget {jt(cat.budget)}
          </span>
        </button>
      )}
    </FormDialog>
  );
};
