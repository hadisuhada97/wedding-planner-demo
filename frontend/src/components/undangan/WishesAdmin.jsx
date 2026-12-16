import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { Card } from "@/components/shared/ui-bits";

export const WishesAdmin = () => {
  const { state, actions } = useStore();
  const wishes = [...(state.wishes || [])].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const remove = (w) => {
    actions.removeWish(w.id);
    toast("Ucapan disembunyikan", { action: { label: "Urungkan", onClick: () => actions.addWish(w) } });
  };
  return (
    <div className="space-y-2.5" data-testid="wishes-admin">
      <p className="px-1 text-xs text-berdua-sub">{wishes.length} ucapan & doa dari tamu. Hapus yang tidak ingin ditampilkan di undangan.</p>
      {wishes.length === 0 && <Card className="py-8 text-center text-sm text-berdua-sub" data-testid="wishes-empty">Belum ada ucapan.</Card>}
      {wishes.map((w) => (
        <Card key={w.id} className="flex gap-3 p-3.5" data-testid={`wish-row-${w.id}`}>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="truncate text-sm font-bold text-berdua-ink">{w.name}</p>
              {w.rsvp && w.rsvp !== "pending" && <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${w.rsvp === "hadir" ? "bg-[#EBF4EC] text-[#2A5B32]" : "bg-[#FDF0EE] text-[#B93838]"}`}>{w.rsvp === "hadir" ? "Hadir" : "Tidak hadir"}</span>}
            </div>
            <p className="mt-0.5 text-sm text-berdua-sub">{w.text}</p>
            <p className="mt-1 text-[10px] text-berdua-sub">{new Date(w.createdAt).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</p>
          </div>
          <button data-testid={`wish-delete-${w.id}`} onClick={() => remove(w)} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#B93838] hover:bg-[#FDF0EE]" aria-label="Hapus ucapan"><Trash2 className="h-4 w-4" /></button>
        </Card>
      ))}
    </div>
  );
};
