import { useState } from "react";
import { toast } from "sonner";
import { Copy, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/store/AppStore";
import { FormDialog, Field, inputCls } from "@/components/shared/FormDialog";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { buildSeserahanText } from "@/components/seserahan/seserahanUtils";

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

export const ShareListDialog = ({ open, onOpenChange }) => {
  const { state } = useStore();
  const [kind, setKind] = useState("all");
  const text = buildSeserahanText(state, kind);
  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="seserahan-share-dialog" title="Bagikan daftar" desc="Kirim ke keluarga yang membantu belanja atau menghias."
      footer={
        <div className="grid grid-cols-2 gap-2">
          <button data-testid="seserahan-share-copy-btn" onClick={async () => { await copyText(text); toast.success("Daftar disalin"); }} className={btnGhost}><Copy className="h-4 w-4" /> Salin</button>
          <a data-testid="seserahan-share-wa-btn" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className={cn(btnPrimary, "bg-[#25A35A] hover:bg-[#1e8a4c]")}>
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      }>
      <Field label="Yang dibagikan">
        <select data-testid="seserahan-share-kind-select" className={inputCls} value={kind} onChange={(e) => setKind(e.target.value)}>
          <option value="all">Seserahan & hantaran</option>
          <option value="seserahan">Seserahan saja</option>
          <option value="hantaran">Hantaran saja</option>
        </select>
      </Field>
      <pre data-testid="seserahan-share-preview" className="max-h-64 overflow-auto whitespace-pre-wrap rounded-2xl bg-berdua-cream p-3 font-sans text-[12px] leading-relaxed text-berdua-ink">{text}</pre>
    </FormDialog>
  );
};
