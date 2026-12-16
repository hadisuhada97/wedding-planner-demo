import { toast } from "sonner";
import { Copy, MessageCircle } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { FormDialog } from "@/components/shared/FormDialog";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { buildBerkasText } from "@/components/berkas/berkasUtils";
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

export const BerkasShareDialog = ({ open, onOpenChange }) => {
  const { state } = useStore();
  const text = open ? buildBerkasText(state) : "";
  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="berkas-share-dialog" title="Bagikan daftar berkas" desc="Kirim ke pasangan atau keluarga yang membantu mengurus."
      footer={
        <div className="grid grid-cols-2 gap-2">
          <button data-testid="berkas-share-copy-btn" onClick={async () => { await copyText(text); toast.success("Daftar berkas disalin"); }} className={btnGhost}><Copy className="h-4 w-4" /> Salin</button>
          <a data-testid="berkas-share-wa-btn" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className={cn(btnPrimary, "bg-[#25A35A] hover:bg-[#1e8a4c]")}>
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      }>
      <pre data-testid="berkas-share-preview" className="max-h-72 overflow-auto whitespace-pre-wrap rounded-2xl bg-berdua-cream p-3 font-sans text-[12px] leading-relaxed text-berdua-ink">{text}</pre>
    </FormDialog>
  );
};
