import { Link } from "react-router-dom";
import { CalendarDays, Store, Sparkles, Users, Gift, Image, MessageCircleHeart, FolderOpen } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { SectionTitle } from "@/components/shared/ui-bits";
import { COLORS } from "@/data/constants";
import { berkasStats } from "@/components/berkas/berkasUtils";
import { entryStatus, todayKey } from "@/components/deeptalk/dtUtils";

export const FEATURES = [
  { slug: "kalender", label: "Kalender", icon: CalendarDays, color: "rose", sub: (s, d) => `${d.upcoming.length} agenda` },
  { slug: "vendor", label: "Vendor", icon: Store, color: "gold", sub: (s, d) => `${d.vendorsUnpaid} belum lunas` },
  { slug: "konsep", label: "Konsep", icon: Sparkles, color: "lavender", sub: (s, d) => `${d.konsepDone}/15` },
  { slug: "tamu", label: "Tamu", icon: Users, color: "sage", sub: (s, d) => `${d.guestsPending} belum RSVP` },
  { slug: "seserahan", label: "Seserahan", icon: Gift, color: "rose", sub: (s, d) => `${d.seserahanBought}/${s.seserahan.length} dibeli` },
  { slug: "moodboard", label: "Mood Board", icon: Image, color: "blue", sub: (s) => (s.moodboard?.length ? `${s.moodboard.length} foto` : "Kosong") },
  { slug: "deeptalk", label: "Deep Talk", icon: MessageCircleHeart, color: "lavender", sub: (s) => { const st = s.deeptalk && entryStatus(s.deeptalk.answers?.[todayKey()]); return !st || st === "none" ? "Mulai" : st === "both" ? "Terbuka" : "1/2 menjawab"; } },
  { slug: "berkas", label: "Berkas", icon: FolderOpen, color: "sage", sub: (s) => { const b = s.berkas && berkasStats(s.berkas); return b ? `${b.complete}/${b.docs} lengkap` : "Dokumen"; } },
];

export const FeatureGrid = () => {
  const { state, d } = useStore();
  return (
    <div className="space-y-2.5" data-testid="feature-grid">
      <SectionTitle title="Semua fitur" />
      <div className="grid grid-cols-4 gap-2">
        {FEATURES.map((f) => (
          <Link key={f.slug} to={`/app/fitur/${f.slug}`} data-testid={`feature-${f.slug}`}
            className="flex flex-col items-center rounded-2xl border border-berdua-line/60 bg-white px-1 py-3 text-center transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <span className="grid h-10 w-10 place-items-center rounded-2xl" style={{ background: COLORS[f.color].bg, color: COLORS[f.color].fg }}>
              <f.icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </span>
            <span className="mt-1.5 text-[12px] font-semibold text-berdua-ink">{f.label}</span>
            <span className="text-[10px] leading-tight text-berdua-sub">{f.sub(state, d)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};
