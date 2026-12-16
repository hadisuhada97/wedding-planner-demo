import { useStore } from "@/store/AppStore";
import { Hero, PageHeader } from "@/components/layout/PageHeader";
import { BackPill } from "@/components/vendor/vendorUtils";
import { Ring } from "@/components/shared/ui-bits";
import { KONSEP_DEFS } from "@/data/constants";
import { PALETTES } from "@/components/konsep/konsepMeta";

export const KonsepHero = () => {
  const { state, d } = useStore();
  const k = state.konsep || {};
  const total = KONSEP_DEFS.length;
  const fix = KONSEP_DEFS.filter((x) => k[x.key]?.choice && k[x.key].status !== "diskusi").length;
  const diskusi = d.konsepDone - fix;
  const pick = (key) => k[key]?.choice;
  const swatch = PALETTES[pick("warna")];
  return (
    <Hero bg="linear-gradient(165deg,#4E3D63 0%,#6B5585 55%,#9483A8 100%)" testid="konsep-hero">
      <PageHeader title="Konsep" />
      <BackPill />
      <div className="flex items-center gap-5 px-5 pt-4">
        <Ring value={(d.konsepDone / total) * 100} size={108} color="#F2DDB0" track="rgba(255,255,255,0.18)">
          <div>
            <p className="font-display text-3xl font-semibold leading-none" data-testid="konsep-done">{d.konsepDone}</p>
            <p className="text-[11px] text-white/80">dari {total}</p>
          </div>
        </Ring>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">Konsep pernikahan</p>
          <p className="font-display text-[26px] font-semibold leading-tight" data-testid="konsep-headline">
            {pick("tema") || "Belum ada tema"}{pick("adat") ? <span className="italic text-white/85"> · {pick("adat")}</span> : null}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5 text-xs font-semibold">
            <span className="rounded-full bg-white/15 px-2.5 py-1" data-testid="konsep-fix-count">{fix} sudah fix</span>
            <span className="rounded-full bg-white/15 px-2.5 py-1" data-testid="konsep-diskusi-count">{diskusi} didiskusikan</span>
          </div>
          {swatch && (
            <div className="mt-2.5 flex items-center gap-1.5" data-testid="konsep-hero-palette">
              {swatch.map((c) => <span key={c} className="h-5 w-5 rounded-full ring-2 ring-white/60" style={{ background: c }} />)}
              <span className="ml-1 text-xs text-white/80">{pick("warna")}</span>
            </div>
          )}
        </div>
      </div>
    </Hero>
  );
};
