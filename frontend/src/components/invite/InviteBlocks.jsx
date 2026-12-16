import { useState } from "react";
import { CalendarDays, Check, Clock, Copy, Gift, MapPin, Quote } from "lucide-react";
import { toast } from "sonner";
import { useCountdown } from "@/lib/useCountdown";
import { fmtLong, parseISO } from "@/lib/format";
import { cn } from "@/lib/utils";
import { copyText } from "@/components/undangan/undanganUtils";

export const dayName = (iso) => parseISO(iso).toLocaleDateString("id-ID", { weekday: "long" });
const mapsUrl = (e) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([e.venue, e.address].filter(Boolean).join(", "))}`;

export const Section = ({ t, title, eyebrow, children, testid }) => (
  <section className="fade-up px-6 py-10 text-center" data-testid={testid}>
    {eyebrow && <p className="text-[11px] font-semibold uppercase tracking-[0.25em]" style={{ color: t.accent }}>{eyebrow}</p>}
    {title && <h2 className={cn("mt-1 text-[30px] leading-tight", t.heading)} style={{ color: t.ink }}>{title}</h2>}
    <div className="mt-5">{children}</div>
  </section>
);

export const InvCard = ({ t, className, children, ...p }) => (
  <div className={cn("rounded-[22px] border p-5", className)} style={{ background: t.card, borderColor: t.line }} {...p}>{children}</div>
);

export const InvButton = ({ t, className, children, ...p }) => (
  <button className={cn("inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-transform active:scale-[0.98] disabled:opacity-50", className)} style={{ background: t.accent, color: t.btnInk }} {...p}>{children}</button>
);

export const CountdownBlock = ({ t, date }) => {
  const c = useCountdown(date);
  return (
    <div className="grid grid-cols-4 gap-2" data-testid="inv-countdown">
      {[[c.days, "Hari"], [c.hours, "Jam"], [c.minutes, "Menit"], [c.seconds, "Detik"]].map(([v, l]) => (
        <InvCard key={l} t={t} className="p-3">
          <p className={cn("text-3xl leading-none", t.heading)} style={{ color: t.ink }}>{v}</p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider" style={{ color: t.sub }}>{l}</p>
        </InvCard>
      ))}
    </div>
  );
};

export const CoupleBlock = ({ t, inv }) => (
  <div className="space-y-6" data-testid="inv-couple">
    {[[inv.fullA, inv.parentsA], [inv.fullB, inv.parentsB]].map(([name, parents], i) => (
      <div key={i}>
        {i === 1 && <p className={cn("mb-5 text-4xl", t.names)} style={{ color: t.accent }}>&amp;</p>}
        <p className={cn("text-[34px] leading-tight", t.names)} style={{ color: t.ink }}>{name}</p>
        {parents && <p className="mt-1.5 text-sm" style={{ color: t.sub }}>{parents}</p>}
      </div>
    ))}
  </div>
);

export const EventsBlock = ({ t, events }) => (
  <div className="space-y-3" data-testid="inv-events">
    {events.map((e) => (
      <InvCard key={e.id} t={t} className="text-center" data-testid={`inv-event-${e.id}`}>
        <p className={cn("text-2xl", t.heading)} style={{ color: t.ink }}>{e.name}</p>
        <div className="mt-3 space-y-1.5 text-sm" style={{ color: t.sub }}>
          <p className="flex items-center justify-center gap-2"><CalendarDays className="h-4 w-4" style={{ color: t.accent }} />{dayName(e.date)}, {fmtLong(e.date)}</p>
          <p className="flex items-center justify-center gap-2"><Clock className="h-4 w-4" style={{ color: t.accent }} />{e.start}{e.end ? ` – ${e.end}` : ""} WIB</p>
          {(e.venue || e.address) && (
            <p className="flex items-start justify-center gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: t.accent }} /><span><b style={{ color: t.ink }}>{e.venue}</b>{e.address && <><br />{e.address}</>}</span></p>
          )}
        </div>
        {(e.venue || e.address) && (
          <a href={mapsUrl(e)} target="_blank" rel="noreferrer" data-testid={`inv-map-${e.id}`} className="mt-4 inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-semibold" style={{ borderColor: t.accent, color: t.accent }}>
            <MapPin className="h-3.5 w-3.5" /> Buka peta lokasi
          </a>
        )}
      </InvCard>
    ))}
  </div>
);

export const StoryBlock = ({ t, story }) => (
  <div className="relative space-y-4 text-left" data-testid="inv-story">
    <span className="absolute bottom-2 left-[11px] top-2 w-px" style={{ background: t.line }} />
    {story.map((s) => (
      <div key={s.id} className="relative pl-9">
        <span className="absolute left-1 top-1.5 h-[15px] w-[15px] rounded-full border-[3px]" style={{ borderColor: t.accent, background: t.bg }} />
        <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: t.accent }}>{s.label}</p>
        <p className={cn("text-xl", t.heading)} style={{ color: t.ink }}>{s.title}</p>
        <p className="mt-0.5 text-sm leading-relaxed" style={{ color: t.sub }}>{s.text}</p>
      </div>
    ))}
  </div>
);

export const GiftsBlock = ({ t, gifts }) => {
  const [copied, setCopied] = useState(null);
  return (
    <div className="space-y-3" data-testid="inv-gifts">
      <p className="text-sm leading-relaxed" style={{ color: t.sub }}>Doa restu kalian sudah sangat berarti. Bila ingin memberi tanda kasih, bisa melalui:</p>
      {gifts.map((g) => (
        <InvCard key={g.id} t={t} className="flex items-center gap-3 text-left" data-testid={`inv-gift-${g.id}`}>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl" style={{ background: t.accent, color: t.btnInk }}><Gift className="h-5 w-5" /></span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: t.accent }}>{g.provider}</p>
            <p className="text-lg font-bold tracking-wide" style={{ color: t.ink }}>{g.number}</p>
            <p className="text-xs" style={{ color: t.sub }}>a.n. {g.holder}</p>
          </div>
          <button data-testid={`inv-gift-copy-${g.id}`} onClick={async () => { await copyText(g.number); setCopied(g.id); toast.success("Nomor disalin"); }}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border" style={{ borderColor: t.line, color: t.accent }} aria-label="Salin nomor">
            {copied === g.id ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          </button>
        </InvCard>
      ))}
    </div>
  );
};

export const QuoteBlock = ({ t, inv }) => (
  <div className="mx-auto max-w-[320px]" data-testid="inv-quote">
    <Quote className="mx-auto h-6 w-6" style={{ color: t.accent }} />
    <p className={cn("mt-2 text-lg italic leading-relaxed", t.heading)} style={{ color: t.ink }}>{inv.quote}</p>
    {inv.quoteSource && <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: t.accent }}>{inv.quoteSource}</p>}
  </div>
);
