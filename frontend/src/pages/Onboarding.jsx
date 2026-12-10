import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { LogoMark } from "@/components/layout/PageHeader";
import { addDays, toISO } from "@/lib/format";
import { StepNames, StepScale, StepBudget, StepSaving, StepShare } from "@/components/onboarding/Steps";

const STEPS = [StepNames, StepScale, StepBudget, StepSaving, StepShare];

export default function Onboarding() {
  const { actions } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    if (location.state?.reset) actions.reset();
  }, [location.state, actions]);
  const [step, setStep] = useState(0);
  const [f, setF] = useState({
    nameA: "", nameB: "", months: 12, weddingDate: toISO(addDays(new Date(), 365)),
    scale: "sedang", guests: 250, budget: 120e6, initialSaving: 0, shareA: 50,
  });
  const set = (c) => setF((p) => ({ ...p, ...c }));
  const Step = STEPS[step];

  const next = () => {
    if (step === 0 && (!f.nameA.trim() || !f.nameB.trim())) return toast.error("Isi nama kamu dan pasangan dulu ya");
    if (step === 0 && new Date(f.weddingDate) <= new Date()) return toast.error("Tanggal hari-H harus di masa depan");
    if (step === 2 && f.budget < 1e6) return toast.error("Budget minimal Rp 1.000.000");
    if (step < STEPS.length - 1) return setStep(step + 1);
    actions.start({ mode: "custom", profile: { ...f, nameA: f.nameA.trim(), nameB: f.nameB.trim() } });
    toast.success("Rencana kalian sudah siap!");
    navigate("/app");
  };

  return (
    <div className="min-h-screen bg-[#EFE4DD]">
      <div className="onboard-bg relative mx-auto flex min-h-screen max-w-[430px] flex-col px-6 pb-8 pt-6 text-white" data-testid="onboarding">
        <div className="flex items-center justify-between">
          {step > 0 ? (
            <button data-testid="onboarding-back-btn" onClick={() => setStep(step - 1)} className="grid h-9 w-9 place-items-center rounded-full bg-white/15 hover:bg-white/25">
              <ArrowLeft className="h-4 w-4" />
            </button>
          ) : (
            <LogoMark />
          )}
          <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">Langkah {step + 1} dari 5</span>
        </div>
        <div key={step} className="mt-8 flex-1 fade-up">
          <Step f={f} set={set} />
        </div>
        <div className="mb-5 flex justify-center gap-1.5" data-testid="onboarding-dots">
          {STEPS.map((_, i) => (
            <span key={i} className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${i === step ? "w-5 bg-white" : "w-1.5 bg-white/40"}`} />
          ))}
        </div>
        <button data-testid="onboarding-next-btn" onClick={next} className="h-13 rounded-2xl bg-white py-3.5 text-[15px] font-semibold text-berdua-rose shadow-lg transition-transform active:scale-[0.98]">
          {step === STEPS.length - 1 ? "Mulai rencana →" : "Lanjut →"}
        </button>
      </div>
    </div>
  );
}
