import { useNavigate } from "react-router-dom";
import { FormDialog } from "@/components/shared/FormDialog";
import { STAGES } from "@/data/constants";
import { useStore } from "@/store/AppStore";
import { btnPrimary } from "@/components/shared/ui-bits";

const Row = ({ label, text }) => (
  <div className="rounded-2xl bg-berdua-cream p-3">
    <p className="text-[11px] font-bold uppercase tracking-wider text-berdua-rose">{label}</p>
    <p className="mt-1 text-sm text-berdua-ink">{text}</p>
  </div>
);

export const GuideDialog = ({ open, onOpenChange, stageIdx }) => {
  const { d } = useStore();
  const navigate = useNavigate();
  const s = STAGES[stageIdx];
  const tasks = d.pending.filter((t) => t.stage === stageIdx);
  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="guide-dialog" title={`Panduan · ${s.title}`} desc={s.focus}
      footer={<button data-testid="guide-open-checklist" className={btnPrimary} onClick={() => navigate("/app/checklist")}>Lihat di Checklist</button>}>
      <Row label="Kalian" text={s.kalian} />
      <Row label="Berdua" text={s.berdua} />
      <Row label="Hasil" text={s.hasil} />
      {tasks.length > 0 && (
        <div>
          <p className="mb-1.5 text-xs font-semibold text-berdua-sub">Tugas di tahap ini</p>
          <ul className="space-y-1 text-sm text-berdua-ink">
            {tasks.map((t) => <li key={t.id}>• {t.title}</li>)}
          </ul>
        </div>
      )}
    </FormDialog>
  );
};
