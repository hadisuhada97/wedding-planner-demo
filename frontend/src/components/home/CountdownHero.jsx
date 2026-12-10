import { useStore } from "@/store/AppStore";
import { useCountdown } from "@/lib/useCountdown";
import { fmtLong } from "@/lib/format";
import { PageHeader } from "@/components/layout/PageHeader";

const Chip = ({ value, label, testid }) => (
  <span data-testid={testid} className="flex items-baseline gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 py-2 backdrop-blur-md">
    <span className="font-display text-xl font-semibold tabular-nums">{String(value).padStart(2, "0")}</span>
    <span className="text-[10px] font-semibold uppercase tracking-wider text-white/75">{label}</span>
  </span>
);

export const CountdownHero = () => {
  const { state } = useStore();
  const p = state.profile;
  const t = useCountdown(p.weddingDate);
  return (
    <section className="relative h-[440px] overflow-hidden text-white" data-testid="home-hero">
      <img src={p.photo} alt="Foto pasangan" className="absolute inset-0 h-full w-full object-cover object-[center_30%]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#7A3E42]/70 via-[#3a2e2b]/15 to-[#2B211E]/85" />
      <PageHeader title={`${p.nameA} & ${p.nameB}`} />
      <div className="absolute inset-x-0 bottom-12 px-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85" data-testid="home-wedding-date">
          Menuju hari bahagia · {fmtLong(p.weddingDate)}
        </p>
        <div className="mt-1 flex items-end gap-3">
          <span className="font-display text-[76px] font-semibold leading-none tabular-nums" data-testid="home-countdown-days">{t.days}</span>
          <span className="mb-2 font-display text-2xl italic leading-6">hari<br />lagi</span>
        </div>
        <div className="mt-3 flex gap-2">
          <Chip value={t.hours} label="Jam" testid="countdown-hours" />
          <Chip value={t.minutes} label="Menit" testid="countdown-minutes" />
          <Chip value={t.seconds} label="Detik" testid="countdown-seconds" />
        </div>
        <p className="mt-3 text-sm font-semibold" data-testid="home-hashtag">{p.hashtag}</p>
      </div>
    </section>
  );
};
