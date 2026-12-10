import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export const vendorStatus = (v) => {
  if (v.price > 0 && v.paid >= v.price) return { key: "lunas", label: "Lunas", cls: "bg-[#EBF4EC] text-[#2A5B32]" };
  if (v.paid > 0) return { key: "dp", label: "Sudah DP", cls: "bg-[#FBF3DC] text-[#705315]" };
  return { key: "belum", label: "Belum bayar", cls: "bg-[#FDF0EE] text-[#B93838]" };
};

export const isChosen = (v) => (v.status || "dipilih") === "dipilih";

export const BackPill = ({ to = "/app" }) => {
  const navigate = useNavigate();
  return (
    <button data-testid="back-btn" onClick={() => navigate(to)} className="ml-5 mt-1 flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur-md hover:bg-white/25">
      <ArrowLeft className="h-3.5 w-3.5" /> Home
    </button>
  );
};
