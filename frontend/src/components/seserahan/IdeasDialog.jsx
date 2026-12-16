import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { SESERAHAN_IDEAS, SESERAHAN_KINDS } from "@/data/constants";
import { FormDialog } from "@/components/shared/FormDialog";
import { btnPrimary } from "@/components/shared/ui-bits";
import { jt } from "@/lib/format";
import { cn } from "@/lib/utils";

export const IdeasDialog = ({ open, onOpenChange, kind }) => {
  const { state, actions } = useStore();
  const [picked, setPicked] = useState([]);
  useEffect(() => { if (open) setPicked([]); }, [open]);
  const existing = new Set(state.seserahan.filter((x) => x.kind === kind).map((x) => x.name.toLowerCase()));
  const ideas = SESERAHAN_IDEAS[kind].filter(([n]) => !existing.has(n.toLowerCase()));
  const toggle = (n) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));
  const add = () => {
    ideas.filter(([n]) => picked.includes(n)).reverse().forEach(([name, category, estimate]) =>
      actions.seserahan.add({ kind, name, category, estimate, qty: 1, note: "", bought: false, price: 0, by: "A", store: "", boughtDate: null, packed: false }));
    toast.success(`${picked.length} barang ditambahkan`);
    onOpenChange(false);
  };
  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="seserahan-ideas-dialog" title={`Ide ${SESERAHAN_KINDS[kind].label.toLowerCase()}`} desc="Pilih yang mau dimasukkan ke daftar. Harga perkiraan bisa diubah nanti."
      footer={<button data-testid="seserahan-ideas-add-btn" disabled={!picked.length} onClick={add} className={`${btnPrimary} w-full`}>Tambahkan {picked.length || ""} barang</button>}>
      {ideas.length === 0 && <p className="py-4 text-center text-sm text-berdua-sub" data-testid="seserahan-ideas-empty">Semua ide sudah ada di daftar kalian.</p>}
      <div className="divide-y divide-berdua-line/70 rounded-2xl border border-berdua-line/70">
        {ideas.map(([n, cat, est]) => {
          const on = picked.includes(n);
          return (
            <button key={n} type="button" data-testid={`seserahan-idea-${n.replace(/\W+/g, "-").toLowerCase()}`} onClick={() => toggle(n)} className="flex w-full items-center gap-3 px-3 py-2.5 text-left">
              <span className={cn("grid h-5 w-5 shrink-0 place-items-center rounded-md border-2", on ? "border-berdua-rose bg-berdua-rose text-white" : "border-berdua-line text-transparent")}><Check className="h-3 w-3" strokeWidth={3} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-berdua-ink">{n}</span>
                <span className="block text-xs text-berdua-sub">{cat} · ±{jt(est)}</span>
              </span>
            </button>
          );
        })}
      </div>
    </FormDialog>
  );
};
