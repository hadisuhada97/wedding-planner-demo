import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";

export const DemoBar = () => {
  const { actions } = useStore();
  const navigate = useNavigate();
  const exit = () => {
    actions.reset();
    navigate("/");
  };
  return (
    <div data-testid="demo-bar" className="sticky top-0 z-30 flex h-9 items-center justify-center gap-3 bg-[#2B211E] text-[11px] font-semibold text-white/90">
      <span>Mode demo</span>
      <button
        data-testid="demo-claim-btn"
        onClick={() => toast("Ini prototipe demo", { description: "Pembelian akses belum tersedia di versi ini." })}
        className="rounded-full bg-berdua-rose px-3 py-1 text-white transition-colors hover:bg-[#a35a5d]"
      >
        Klaim akses lifetime
      </button>
      <button data-testid="demo-exit-btn" onClick={exit} className="underline underline-offset-2 hover:text-white">
        Keluar
      </button>
    </div>
  );
};
