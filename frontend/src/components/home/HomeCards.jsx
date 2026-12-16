import { useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { Card, SectionTitle } from "@/components/shared/ui-bits";
import { parseISO } from "@/lib/format";

const Stat = ({ value, label, onClick, testid, tone }) => (
  <button data-testid={testid} onClick={onClick} className="rounded-2xl bg-berdua-cream p-3 text-left transition-colors hover:bg-berdua-soft">
    <p className="font-display text-3xl font-semibold" style={{ color: tone }}>{value}</p>
    <p className="text-xs text-berdua-sub">{label}</p>
  </button>
);

export const AttentionCard = () => {
  const { d } = useStore();
  const navigate = useNavigate();
  return (
    <Card data-testid="attention-card">
      <h2 className="font-display text-[20px] font-semibold text-berdua-ink">Perlu perhatian</h2>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Stat testid="attention-vendors" value={d.vendorsUnpaid} label="vendor belum lunas" tone="#8C4A4D" onClick={() => navigate("/app/fitur/vendor")} />
        <Stat testid="attention-guests" value={d.guestsPending} label="tamu belum RSVP" tone="#4F6B52" onClick={() => navigate("/app/fitur/tamu")} />
        {d.overdue.length > 0 && <Stat testid="attention-overdue" value={d.overdue.length} label="tugas terlewat" tone="#B93838" onClick={() => navigate("/app/checklist")} />}
        {d.unpaidInstallments.length > 0 && <Stat testid="attention-installments" value={d.unpaidInstallments.length} label="cicilan bulan ini" tone="#8B7A2E" onClick={() => navigate("/app/tabungan")} />}
      </div>
    </Card>
  );
};

export const AgendaList = () => {
  const { d } = useStore();
  const items = d.upcoming.slice(0, 3);
  return (
    <div className="space-y-2.5" data-testid="agenda-list">
      <SectionTitle title="Agenda terdekat" right={`${d.upcoming.length} agenda`} />
      <Card className="divide-y divide-berdua-line/70 p-0">
        {items.length === 0 && <p className="p-4 text-sm text-berdua-sub">Belum ada agenda.</p>}
        {items.map((e) => {
          const dt = parseISO(e.date);
          return (
            <div key={e.id} className="flex items-center gap-3 p-3.5" data-testid={`agenda-item-${e.id}`}>
              <span className="w-11 shrink-0 rounded-xl bg-[#F3E3E1] py-1.5 text-center text-berdua-rose">
                <b className="block font-display text-lg leading-none">{dt.getDate()}</b>
                <span className="text-[10px] font-bold uppercase">{dt.toLocaleDateString("id-ID", { month: "short" })}</span>
              </span>
              <span className="text-sm font-medium text-berdua-ink">{e.title}</span>
            </div>
          );
        })}
      </Card>
    </div>
  );
};

export const QuickTiles = () => {
  const { state, d } = useStore();
  const navigate = useNavigate();
  return (
    <div className="grid grid-cols-3 gap-2.5" data-testid="quick-tiles">
      <button data-testid="tile-undangan" onClick={() => navigate("/app/fitur/undangan")} className="rounded-2xl bg-[#FBF3DC] p-3 text-left">
        <Mail className="h-4 w-4 text-[#8B7A2E]" />
        <p className="mt-2 font-display text-lg font-semibold text-berdua-ink">{state.invitation?.status === "terbit" ? "Terbit" : "Draf"}</p>
        <p className="text-[11px] text-berdua-sub">{state.invitation?.status === "terbit" ? `${state.guests.filter((g) => g.invite?.respondedAt).length} tamu menjawab` : "undangan siap terbit"}</p>
      </button>
      <button data-testid="tile-seserahan" onClick={() => navigate("/app/fitur/seserahan")} className="rounded-2xl bg-[#F3E3E1] p-3 text-left">
        <p className="font-display text-2xl font-semibold text-berdua-rose">{d.seserahanBought}/{state.seserahan.length}</p>
        <p className="text-[11px] text-berdua-sub">seserahan dibeli</p>
      </button>
      <button data-testid="tile-konsep" onClick={() => navigate("/app/fitur/konsep")} className="rounded-2xl bg-[#E4ECE2] p-3 text-left">
        <p className="font-display text-2xl font-semibold text-[#4F6B52]">{d.konsepDone}/15</p>
        <p className="text-[11px] text-berdua-sub">konsep ditentukan</p>
      </button>
    </div>
  );
};
