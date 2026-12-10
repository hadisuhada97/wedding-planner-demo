import { Navigate, useNavigate } from "react-router-dom";
import { ArrowRight, Sparkles, PenLine } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { LogoMark } from "@/components/layout/PageHeader";

const Option = ({ testid, title, badge, desc, icon: Icon, onClick }) => (
  <button
    data-testid={testid}
    onClick={onClick}
    className="group w-full rounded-2xl border border-berdua-line bg-white p-4 text-left transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-berdua-rose/50 hover:shadow-md"
  >
    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-2 text-[15px] font-semibold text-berdua-ink">
        <Icon className="h-4 w-4 text-berdua-rose" />
        {title}
      </span>
      <span className="rounded-full bg-[#F3E3E1] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-berdua-rose">{badge}</span>
    </div>
    <p className="mt-1 text-[13px] text-berdua-sub">{desc}</p>
    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-berdua-rose opacity-0 transition-opacity group-hover:opacity-100">
      Mulai <ArrowRight className="h-3 w-3" />
    </span>
  </button>
);

export default function Start() {
  const { state, actions } = useStore();
  const navigate = useNavigate();
  if (state) return <Navigate to="/app" replace />;
  const sample = () => {
    actions.start({ mode: "sample" });
    navigate("/app");
  };
  return (
    <div className="min-h-screen bg-[#EFE4DD]">
      <div className="relative mx-auto flex min-h-screen max-w-[430px] flex-col overflow-hidden bg-berdua-cream">
        <img src="/img/couple2.jpg" alt="" className="absolute inset-x-0 top-0 h-[56%] w-full object-cover" />
        <div className="absolute inset-x-0 top-0 h-[56%] bg-gradient-to-b from-[#3a2e2b]/40 via-[#3a2e2b]/10 to-berdua-cream" />
        <div className="relative flex items-center gap-2.5 px-5 pt-5">
          <LogoMark />
          <span className="font-display text-2xl text-white drop-shadow">berdua.</span>
        </div>
        <div className="relative mt-auto space-y-4 rounded-t-[28px] bg-berdua-cream px-5 pb-8 pt-7 fade-up">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-berdua-rose">Demo interaktif</p>
          <h1 className="font-display text-[30px] font-semibold leading-tight text-berdua-ink">
            Satu target. Satu rencana. <em className="text-berdua-rose">Dikerjakan berdua.</em>
          </h1>
          <div className="space-y-1 pt-2">
            <h2 className="font-display text-xl text-berdua-ink">Mau coba dengan cara apa?</h2>
            <p className="text-[13px] text-berdua-sub">Keduanya sama-sama bisa mulai tanpa daftar</p>
          </div>
          <Option testid="start-sample-btn" icon={Sparkles} title="Lihat contoh langsung" badge="Cepat" desc="Sudah terisi data contoh. Langsung jelajahi." onClick={sample} />
          <Option testid="start-custom-btn" icon={PenLine} title="Isi data sendiri" badge="Lebih terasa" desc="Pakai nama, tanggal, dan budget kalian. Rencana dibuat dari budget itu." onClick={() => navigate("/mulai")} />
          <p className="text-center text-[11px] text-berdua-sub">Data percobaan hanya tersimpan di browser ini.</p>
        </div>
      </div>
    </div>
  );
}
