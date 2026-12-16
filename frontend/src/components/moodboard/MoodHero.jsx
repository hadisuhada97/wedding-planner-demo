import { useEffect, useState } from "react";
import { useStore } from "@/store/AppStore";
import { Hero, PageHeader } from "@/components/layout/PageHeader";
import { BackPill } from "@/components/vendor/vendorUtils";
import { KONSEP_DEFS } from "@/data/constants";
import { usePinSrc } from "@/components/moodboard/moodUtils";
import { fmtBytes, storageUsage } from "@/lib/imageStore";

const Thumb = ({ pin, className }) => {
  const src = usePinSrc(pin);
  return <div className={`overflow-hidden rounded-2xl bg-white/15 ring-2 ring-white/40 ${className}`}>{src && <img src={src} alt="" className="h-full w-full object-cover" />}</div>;
};

export const MoodHero = () => {
  const { state } = useStore();
  const pins = state.moodboard || [];
  const [usage, setUsage] = useState(null);
  const uploads = pins.filter((p) => p.imgId).length;
  useEffect(() => { storageUsage().then(setUsage); }, [uploads]);
  const cats = new Set(pins.map((p) => p.konsepKey).filter((k) => KONSEP_DEFS.some((d) => d.key === k)));
  const favs = pins.filter((p) => p.fav).length;
  const cover = [...pins.filter((p) => p.fav), ...pins.filter((p) => !p.fav)].slice(0, 3);
  return (
    <Hero bg="linear-gradient(165deg,#2F4A66 0%,#3F5F7F 55%,#7C97B3 100%)" testid="mood-hero">
      <PageHeader title="Mood Board" />
      <BackPill />
      <div className="flex items-end gap-4 px-5 pt-4">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">Papan inspirasi</p>
          <p className="font-display text-[44px] font-semibold leading-tight"><span data-testid="mood-count">{pins.length}</span> <span className="text-2xl italic">foto</span></p>
          <div className="mt-1 flex flex-wrap gap-1.5 text-xs font-semibold">
            <span className="rounded-full bg-white/15 px-2.5 py-1" data-testid="mood-cat-count">{cats.size}/15 konsep</span>
            <span className="rounded-full bg-white/15 px-2.5 py-1" data-testid="mood-fav-count">{favs} favorit</span>
          </div>
          {usage && <p className="mt-2 text-[11px] text-white/70" data-testid="mood-storage">{uploads ? `${uploads} foto upload · ${fmtBytes(usage.used)} di browser ini` : "Foto upload disimpan di browser ini"}</p>}
        </div>
        {cover.length > 0 && (
          <div className="relative h-[104px] w-[112px] shrink-0" data-testid="mood-cover">
            {cover[2] && <Thumb pin={cover[2]} className="absolute left-0 top-3 h-20 w-16 -rotate-6" />}
            {cover[1] && <Thumb pin={cover[1]} className="absolute right-0 top-2 h-20 w-16 rotate-6" />}
            <Thumb pin={cover[0]} className="absolute left-1/2 top-0 h-24 w-[72px] -translate-x-1/2" />
          </div>
        )}
      </div>
    </Hero>
  );
};
