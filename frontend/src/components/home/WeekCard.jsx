import { useNavigate } from "react-router-dom";
import { Flame } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { Card } from "@/components/shared/ui-bits";
import { jt } from "@/lib/format";
import { cn } from "@/lib/utils";

const dayCls = (day) => {
  if (day.by.includes("A")) return "bg-berdua-rose text-white border-berdua-rose";
  if (day.by.includes("B")) return "bg-[#6E8B6B] text-white border-[#6E8B6B]";
  if (day.isToday) return "border-berdua-ink text-berdua-ink font-bold";
  if (day.isFuture) return "border-transparent text-[#C8BCB5]";
  return "border-berdua-line text-berdua-sub";
};

export const WeekCard = () => {
  const { state, d } = useStore();
  const navigate = useNavigate();
  const { days, streak, savedThisWeek } = d.week;
  return (
    <Card data-testid="week-card">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[20px] font-semibold text-berdua-ink">Minggu ini berdua</h2>
        <span className="flex items-center gap-1 rounded-full bg-[#FBF3DC] px-2.5 py-1 text-xs font-bold text-[#705315]" data-testid="week-streak">
          <Flame className="h-3.5 w-3.5 text-[#D9822B]" /> {streak} minggu
        </span>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1.5">
        {days.map((day) => (
          <span key={day.iso} data-testid={`week-day-${day.label}`} className={cn("rounded-full border py-1 text-center text-[11px] font-semibold", dayCls(day))}>
            {day.label}
          </span>
        ))}
      </div>
      {savedThisWeek ? (
        <p className="mt-3 rounded-xl bg-[#EBF4EC] py-2.5 text-center text-[13px] font-semibold text-[#2A5B32]" data-testid="week-status">✓ Sudah ada setoran minggu ini</p>
      ) : (
        <button data-testid="week-status" onClick={() => navigate("/app/tabungan?aksi=menabung")} className="mt-3 w-full rounded-xl bg-[#FBF3DC] py-2.5 text-[13px] font-semibold text-[#705315]">
          Belum ada setoran minggu ini · Setor sekarang →
        </button>
      )}
      <div className="mt-3 flex justify-between text-xs text-berdua-sub">
        <span>Target bulan ini <b className="text-berdua-ink" data-testid="week-month-target">{jt(d.perMonth)}</b></span>
        <span>{d.monthShort > 0 ? <>kurang <b className="text-berdua-ink" data-testid="week-month-short">{jt(d.monthShort)}</b></> : <b className="text-[#2A5B32]">Target tercapai</b>}</span>
      </div>
      <div className="mt-2 flex gap-3 text-[11px] text-berdua-sub">
        <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-berdua-rose" />{state.profile.nameA}</span>
        <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-[#6E8B6B]" />{state.profile.nameB}</span>
      </div>
    </Card>
  );
};
