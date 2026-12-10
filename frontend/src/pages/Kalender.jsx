import { useState } from "react";
import { Plus } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { Hero, PageHeader, Sheet } from "@/components/layout/PageHeader";
import { BackPill } from "@/components/vendor/vendorUtils";
import { MonthGrid } from "@/components/kalender/MonthGrid";
import { AgendaItems } from "@/components/kalender/AgendaItems";
import { EventDialog } from "@/components/kalender/EventDialog";
import { useMonthItems } from "@/components/kalender/useMonthItems";
import { SectionTitle } from "@/components/shared/ui-bits";
import { daysUntil, fmtLong, relLabel, toISO } from "@/lib/format";

const KalenderHero = () => {
  const { state, d } = useStore();
  const soon = d.upcoming.filter((e) => daysUntil(e.date) <= 30);
  const next = d.upcoming[0];
  return (
    <Hero bg="linear-gradient(165deg,#7A3E42 0%,#9B5A5A 60%,#B57A76 100%)" testid="kalender-hero">
      <PageHeader title="Kalender" />
      <BackPill />
      <div className="px-5 pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">30 hari ke depan</p>
        <p className="font-display text-[44px] font-semibold leading-tight"><span data-testid="kalender-soon-count">{soon.length}</span> <span className="text-2xl italic">agenda</span></p>
        <p className="text-sm text-white/80">Hari-H {fmtLong(state.profile.weddingDate)} · {d.daysLeft} hari lagi</p>
        {next && (
          <div className="mt-4 rounded-2xl bg-white p-3.5 text-berdua-ink shadow-md" data-testid="kalender-next">
            <p className="text-xs text-berdua-sub">Agenda berikutnya · {relLabel(daysUntil(next.date))}</p>
            <p className="font-semibold">{next.title}</p>
            <p className="text-[11px] text-berdua-sub">{fmtLong(next.date)}{next.time && ` · ${next.time.replace(":", ".")}`}{next.location && ` · ${next.location}`}</p>
          </div>
        )}
      </div>
    </Hero>
  );
};

export default function Kalender() {
  const now = new Date();
  const [cur, setCur] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const [selected, setSelected] = useState(toISO(now));
  const [edit, setEdit] = useState(undefined);
  const items = useMonthItems(cur.y, cur.m);
  const shift = (n) => setCur(({ y, m }) => ({ y: new Date(y, m + n, 1).getFullYear(), m: new Date(y, m + n, 1).getMonth() }));
  const today = () => {
    setCur({ y: now.getFullYear(), m: now.getMonth() });
    setSelected(toISO(now));
  };
  const dayItems = items.filter((i) => i.date === selected);
  return (
    <div data-testid="kalender-page">
      <KalenderHero />
      <Sheet>
        <MonthGrid y={cur.y} m={cur.m} items={items} selected={selected} onSelect={setSelected} onShift={shift} onToday={today} />
        <SectionTitle testid="selected-day-title" title={fmtLong(selected)} right={
          <button data-testid="event-add-btn" onClick={() => setEdit(null)} className="flex items-center gap-1 font-semibold text-berdua-rose"><Plus className="h-3.5 w-3.5" />Tambah</button>
        } />
        <AgendaItems testid="day-agenda" items={dayItems} onEdit={setEdit} empty="Tidak ada agenda di tanggal ini." />
        <SectionTitle title="Semua agenda bulan ini" right={`${items.length} item`} />
        <AgendaItems testid="month-agenda" items={items} showDate onEdit={setEdit} empty="Belum ada agenda bulan ini." />
      </Sheet>
      <EventDialog open={edit !== undefined} onOpenChange={(o) => !o && setEdit(undefined)} event={edit} defaultDate={selected} />
    </div>
  );
}
