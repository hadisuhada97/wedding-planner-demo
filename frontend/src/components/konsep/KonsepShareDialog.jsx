import { toast } from "sonner";
import { Copy, MessageCircle } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { FormDialog } from "@/components/shared/FormDialog";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { buildKonsepText } from "@/components/konsep/konsepMeta";
import { cn } from "@/lib/utils";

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

export const KonsepShareDialog = ({ open, onOpenChange }) => {
  const { state } = useStore();
  const text = buildKonsepText(state);
  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="konsep-share-dialog" title="Bagikan konsep" desc="Kirim ringkasan konsep ke keluarga, WO, atau vendor."
      footer={
        <div className="grid grid-cols-2 gap-2">
          <button data-testid="konsep-share-copy-btn" onClick={async () => { await copyText(text); toast.success("Ringkasan konsep disalin"); }} className={btnGhost}><Copy className="h-4 w-4" /> Salin</button>
          <a data-testid="konsep-share-wa-btn" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className={cn(btnPrimary, "bg-[#25A35A] hover:bg-[#1e8a4c]")}>
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      }>
      <pre data-testid="konsep-share-preview" className="max-h-72 overflow-auto whitespace-pre-wrap rounded-2xl bg-berdua-cream p-3 font-sans text-[12px] leading-relaxed text-berdua-ink">{text}</pre>
    </FormDialog>
  );
};
