import { useStore } from "@/store/AppStore";
import { Hero, PageHeader } from "@/components/layout/PageHeader";
import { BackPill } from "@/components/vendor/vendorUtils";
import { jt, rp, sum } from "@/lib/format";

export const pax = (g) => Number(g.count) || 1;

export const useGuestStats = () => {
  const { state, d } = useStore();
  const g = state.guests;
  const by = (f) => sum(g.filter(f), pax);
  const hadir = by((x) => x.rsvp === "hadir");
  const pending = by((x) => x.rsvp === "pending");
  const est = hadir + pending;
  const katering = d.cats.find((c) => c.id === "katering");
  const perPax = katering && state.profile.guests ? Math.round(katering.budget / state.profile.guests / 500) * 500 : 0;
  return {
    total: by(() => true), hadir, pending, tidak: by((x) => x.rsvp === "tidak"), est,
    sideA: by((x) => x.side === "A"), sideB: by((x) => x.side === "B"),
    perPax, cateringCost: est * perPax, cateringBudget: katering?.budget || 0,
  };
};

const Stat = ({ label, value, testid }) => (
  <div className="rounded-2xl border border-white/20 bg-white/10 p-2.5 text-center">
    <p className="font-display text-2xl font-semibold" data-testid={testid}>{value}</p>
    <p className="text-[10px] font-semibold uppercase tracking-wider text-white/75">{label}</p>
  </div>
);

export const GuestHero = () => {
  const { state } = useStore();
  const s = useGuestStats();
  const { nameA, nameB, guests: target } = state.profile;
  const aPct = s.total ? (s.sideA / s.total) * 100 : 50;
  return (
    <Hero bg="linear-gradient(165deg,#3F5A42 0%,#55704F 55%,#7F9A78 100%)" testid="guest-hero">
      <PageHeader title="Tamu" />
      <BackPill />
      <div className="px-5 pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">Total diundang</p>
        <p className="font-display text-[44px] font-semibold leading-tight"><span data-testid="guest-total">{s.total}</span> <span className="text-2xl italic">orang</span></p>
        <p className="text-sm text-white/80">{state.guests.length} undangan · rencana awal {target} tamu</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Stat label="Hadir" value={s.hadir} testid="guest-hadir" />
          <Stat label="Belum RSVP" value={s.pending} testid="guest-pending" />
          <Stat label="Tidak hadir" value={s.tidak} testid="guest-tidak" />
        </div>
        <div className="mt-3 flex justify-between text-xs font-semibold"><span>Pihak {nameA} · {s.sideA}</span><span>Pihak {nameB} · {s.sideB}</span></div>
        <div className="mt-1.5 flex h-2.5 overflow-hidden rounded-full bg-white/20" data-testid="guest-side-bar">
          <span className="h-full bg-[#F3E3E1]" style={{ width: `${aPct}%` }} />
          <span className="h-full flex-1 bg-[#F2DDB0]" />
        </div>
        <div className="mt-4 rounded-2xl bg-white p-3.5 text-berdua-ink shadow-md" data-testid="catering-estimate">
          <p className="text-xs text-berdua-sub">Estimasi katering (hadir + belum RSVP)</p>
          <p className="text-lg font-bold" data-testid="catering-cost">{rp(s.cateringCost)}</p>
          <p className="text-[11px] text-berdua-sub">{s.est} orang × {rp(s.perPax)} · budget katering {jt(s.cateringBudget)}</p>
        </div>
      </div>
    </Hero>
  );
};
