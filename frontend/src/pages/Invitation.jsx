import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Heart, MailOpen } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { THEMES } from "@/data/invitation";
import { CountdownBlock, CoupleBlock, EventsBlock, GiftsBlock, InvButton, QuoteBlock, Section, StoryBlock, dayName } from "@/components/invite/InviteBlocks";
import { RsvpBlock, WishesBlock } from "@/components/invite/RsvpBlocks";
import { fmtLong } from "@/lib/format";
import { cn } from "@/lib/utils";

const Notice = ({ title, text }) => (
  <div className="grid min-h-screen place-items-center bg-berdua-cream px-6 text-center" data-testid="inv-notice">
    <div>
      <MailOpen className="mx-auto h-10 w-10 text-berdua-rose" />
      <p className="mt-3 font-display text-2xl font-semibold text-berdua-ink">{title}</p>
      <p className="mt-1 text-sm text-berdua-sub">{text}</p>
      <Link to="/app/fitur/undangan" className="mt-5 inline-block text-sm font-semibold text-berdua-rose underline">Buka aplikasi Berdua</Link>
    </div>
  </div>
);

export default function Invitation() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const { state, actions } = useStore();
  const preview = params.get("preview") === "1";
  const themeOverride = params.get("tema");
  const token = params.get("to");
  const [opened, setOpened] = useState(false);
  const inv = state?.invitation;
  const guest = useMemo(() => (token && state ? state.guests.find((g) => g.token === token) : null), [token, state]);
  const valid = inv && inv.slug === slug;
  const live = valid && inv.status === "terbit";

  useEffect(() => {
    if (live && guest && !preview) actions.markInvite(guest.id, "openedAt");
  }, [live, guest?.id, preview]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!valid) return <Notice title="Undangan tidak ditemukan" text="Link undangan ini tidak tersedia di perangkat ini. Pada demo, undangan hanya bisa dibuka di browser yang sama." />;
  if (!live && !preview) return <Notice title="Undangan belum diterbitkan" text="Kedua mempelai masih menyiapkan undangan ini." />;

  const t = THEMES[themeOverride] || THEMES[inv.theme] || THEMES.islami;
  const sec = inv.sections || {};
  const firstDate = inv.events[0]?.date || state.profile.weddingDate;
  const { nameA, nameB } = state.profile;
  const wishes = state.wishes || [];

  return (
    <div className="min-h-screen" style={{ background: t.bg }} data-testid="invitation-page">
      <div className="relative mx-auto max-w-[480px] overflow-hidden" style={{ background: t.bg }}>
        {preview && (
          <div className="sticky top-0 z-40 flex items-center justify-between bg-berdua-espresso px-4 py-2 text-xs font-semibold text-white" data-testid="inv-preview-bar">
            <Link to="/app/fitur/undangan" className="flex items-center gap-1.5"><ArrowLeft className="h-3.5 w-3.5" /> Kembali ke editor</Link>
            <span className="rounded-full bg-white/15 px-2 py-0.5">Pratinjau · {t.label}</span>
          </div>
        )}
        {/* Cover */}
        <section className={cn("relative flex min-h-[100svh] flex-col items-center justify-center bg-cover bg-center px-8 text-center transition-[min-height] duration-700", opened && "min-h-[88svh]")}
          style={{ backgroundImage: `url(${t.cover})` }} data-testid="inv-cover">
          <div className={cn("fade-up max-w-[300px]", t.panel)}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em]" style={{ color: t.accent }}>The Wedding of</p>
            <h1 className={cn("mt-3 text-[46px] leading-[1.05]", t.names)} style={{ color: t.ink }} data-testid="inv-cover-names">{nameA} <span style={{ color: t.accent }}>&amp;</span> {nameB}</h1>
            <p className="mt-3 text-sm font-semibold" style={{ color: t.sub }}>{dayName(firstDate)}, {fmtLong(firstDate)}</p>
            <div className="mx-auto my-5 h-px w-16" style={{ background: t.accent }} />
            <p className="text-xs" style={{ color: t.sub }}>Kepada Yth. Bapak/Ibu/Saudara/i</p>
            <p className="mt-1 text-lg font-bold" style={{ color: t.ink }} data-testid="inv-guest-name">{guest ? guest.name : "Tamu Undangan"}</p>
            {!opened && (
              <InvButton t={t} className="mt-6" onClick={() => { setOpened(true); setTimeout(() => document.getElementById("inv-content")?.scrollIntoView({ behavior: "smooth" }), 50); }} data-testid="inv-open-btn">
                <MailOpen className="h-4 w-4" /> Buka Undangan
              </InvButton>
            )}
          </div>
        </section>

        {opened && (
          <div id="inv-content" data-testid="inv-content">
            <Section t={t} testid="inv-sec-opening">
              <QuoteBlock t={t} inv={inv} />
              <p className="mx-auto mt-6 max-w-[320px] text-sm leading-relaxed" style={{ color: t.sub }}>{inv.opening}</p>
            </Section>
            <Section t={t} eyebrow="Mempelai" title="Kami yang berbahagia" testid="inv-sec-couple"><CoupleBlock t={t} inv={inv} /></Section>
            {sec.countdown && <Section t={t} eyebrow="Menuju hari bahagia" title="Hitung mundur" testid="inv-sec-countdown"><CountdownBlock t={t} date={firstDate} /></Section>}
            <Section t={t} eyebrow="Save the date" title="Rangkaian acara" testid="inv-sec-events"><EventsBlock t={t} events={inv.events} /></Section>
            {sec.story && inv.story.length > 0 && <Section t={t} eyebrow="Our story" title="Cerita kami" testid="inv-sec-story"><StoryBlock t={t} story={inv.story} /></Section>}
            <Section t={t} eyebrow="RSVP" title="Konfirmasi kehadiran" testid="inv-sec-rsvp">
              {guest ? <RsvpBlock t={t} guest={guest} preview={preview} /> : (
                <p className="text-sm" style={{ color: t.sub }} data-testid="inv-rsvp-generic">Konfirmasi kehadiran tersedia lewat link pribadi yang dikirim kedua mempelai.</p>
              )}
            </Section>
            {sec.wishes && <Section t={t} eyebrow="Ucapan & doa" title="Doa untuk kami" testid="inv-sec-wishes"><WishesBlock t={t} wishes={wishes} canWrite={!guest} preview={preview} /></Section>}
            {sec.gifts && inv.gifts.length > 0 && <Section t={t} eyebrow="Amplop digital" title="Tanda kasih" testid="inv-sec-gifts"><GiftsBlock t={t} gifts={inv.gifts} /></Section>}
            <footer className="px-6 pb-14 pt-6 text-center" data-testid="inv-footer">
              <p className="text-sm" style={{ color: t.sub }}>Merupakan suatu kehormatan bagi kami apabila berkenan hadir dan memberikan doa restu.</p>
              <p className={cn("mt-4 text-4xl", t.names)} style={{ color: t.ink }}>{nameA} &amp; {nameB}</p>
              <p className="mt-8 flex items-center justify-center gap-1 text-[11px]" style={{ color: t.sub }}>Dibuat dengan <Heart className="h-3 w-3" style={{ color: t.accent }} fill="currentColor" /> Berdua</p>
            </footer>
          </div>
        )}
      </div>
    </div>
  );
}
