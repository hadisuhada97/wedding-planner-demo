import { useStore } from "@/store/AppStore";
import { Hero, PageHeader } from "@/components/layout/PageHeader";
import { BackPill } from "@/components/vendor/vendorUtils";
import { Ring } from "@/components/shared/ui-bits";
import { RELIGIONS } from "@/data/berkas";
import { berkasStats } from "@/components/berkas/berkasUtils";

const Bar = ({ label, v, testid }) => (
  <div data-testid={testid}>
    <div className="flex justify-between text-[11px] font-semibold"><span className="truncate">{label}</span><span>{v[0]}/{v[1]}</span></div>
    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/20">
      <div className="h-full rounded-full bg-[#F2DDB0] transition-[width] duration-700" style={{ width: `${v[1] ? (v[0] / v[1]) * 100 : 0}%` }} />
    </div>
  </div>
);

export const BerkasHero = () => {
  const { state } = useStore();
  const b = state.berkas;
  const rel = RELIGIONS[b.religion] || RELIGIONS.islam;
  const s = berkasStats(b);
  const { nameA, nameB } = state.profile;
  return (
    <Hero bg="linear-gradient(165deg,#2F5D5A 0%,#4E7F78 55%,#8FB3A9 100%)" testid="berkas-hero">
      <PageHeader title="Berkas Nikah" />
      <BackPill />
      <div className="flex items-center gap-5 px-5 pt-4">
        <Ring value={s.pct} size={108} color="#F2DDB0" track="rgba(255,255,255,0.18)">
          <div>
            <p className="font-display text-3xl font-semibold leading-none" data-testid="berkas-pct">{Math.round(s.pct)}%</p>
            <p className="text-[11px] text-white/80">siap</p>
          </div>
        </Ring>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">{rel.office}</p>
          <p className="font-display text-[26px] font-semibold leading-tight">
            <span data-testid="berkas-complete">{s.complete}</span>/<span data-testid="berkas-docs">{s.docs}</span> <span className="text-lg italic">dokumen lengkap</span>
          </p>
          <div className="mt-2 space-y-1.5">
            <Bar label={nameA} v={s.person.A} testid="berkas-progress-A" />
            <Bar label={nameB} v={s.person.B} testid="berkas-progress-B" />
            <Bar label="Berdua" v={s.joint} testid="berkas-progress-joint" />
          </div>
        </div>
      </div>
    </Hero>
  );
};
