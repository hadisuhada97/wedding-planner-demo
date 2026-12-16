import { useState } from "react";
import { toast } from "sonner";
import { Copy, Share2, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/store/AppStore";
import { RUNDOWN_SESSIONS } from "@/data/constants";
import { FormDialog, Field, inputCls } from "@/components/shared/FormDialog";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { buildRundownText } from "@/components/rundown/rundownUtils";

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
};

export const ShareDialog = ({ open, onOpenChange }) => {
  const { state } = useStore();
  const [session, setSession] = useState("all");
  const [withDetail, setWithDetail] = useState(true);
  const text = buildRundownText(state, { session, withDetail });
  const copy = async () => {
    await copyText(text);
    toast.success("Rundown disalin", { description: "Tinggal tempel di grup keluarga." });
  };
  const share = async () => {
    try {
      await navigator.share({ title: "Rundown Hari-H", text });
    } catch {
      /* user cancelled */
    }
  };
  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="share-dialog" title="Bagikan ke keluarga" desc="Kirim rundown lewat WhatsApp atau salin teksnya."
      footer={
        <div className="grid grid-cols-2 gap-2">
          <button data-testid="share-copy-btn" onClick={copy} className={btnGhost}><Copy className="h-4 w-4" /> Salin</button>
          <a data-testid="share-wa-btn" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className={cn(btnPrimary, "bg-[#25A35A] hover:bg-[#1e8a4c]")}>
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          {typeof navigator !== "undefined" && navigator.share && (
            <button data-testid="share-native-btn" onClick={share} className={`${btnGhost} col-span-2`}><Share2 className="h-4 w-4" /> Bagikan lewat aplikasi lain</button>
          )}
        </div>
      }>
      <div className="grid grid-cols-[1fr_auto] items-end gap-2">
        <Field label="Sesi yang dibagikan">
          <select data-testid="share-session-select" className={inputCls} value={session} onChange={(e) => setSession(e.target.value)}>
            <option value="all">Semua sesi</option>
            {RUNDOWN_SESSIONS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <label className="flex h-11 items-center gap-2 text-xs font-semibold text-berdua-sub">
          <input data-testid="share-detail-toggle" type="checkbox" checked={withDetail} onChange={(e) => setWithDetail(e.target.checked)} className="h-4 w-4 accent-[#8C4A4D]" />
          PIC & lokasi
        </label>
      </div>
      <pre data-testid="share-preview" className="max-h-64 overflow-auto whitespace-pre-wrap rounded-2xl bg-berdua-cream p-3 font-sans text-[12px] leading-relaxed text-berdua-ink">{text}</pre>
    </FormDialog>
  );
};
