import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ImagePlus } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { MoodHero } from "@/components/moodboard/MoodHero";
import { PinCard } from "@/components/moodboard/PinCard";
import { UploadDialog } from "@/components/moodboard/UploadDialog";
import { PinViewer } from "@/components/moodboard/PinViewer";
import { MOOD_CATS } from "@/components/moodboard/moodUtils";
import { Card, SectionTitle, btnPrimary } from "@/components/shared/ui-bits";
import { Sheet } from "@/components/layout/PageHeader";
import { cn } from "@/lib/utils";

const chip = (on) => cn("shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors", on ? "border-berdua-ink bg-berdua-ink text-white" : "border-berdua-line bg-white text-berdua-sub");

export default function MoodBoard() {
  const { state, actions } = useStore();
  const [params, setParams] = useSearchParams();
  const filter = params.get("k") || "all";
  const setFilter = (k) => setParams(k === "all" ? {} : { k }, { replace: true });
  const [files, setFiles] = useState(null);
  const [viewIdx, setViewIdx] = useState(null);
  const [viewIds, setViewIds] = useState([]); // snapshot of the list when the viewer opens
  const inputRef = useRef(null);
  const pins = state.moodboard || [];

  const usedCats = MOOD_CATS.filter((c) => pins.some((p) => p.konsepKey === c.key));
  const visible = useMemo(() => {
    if (filter === "all") return pins;
    if (filter === "fav") return pins.filter((p) => p.fav);
    return pins.filter((p) => p.konsepKey === filter);
  }, [pins, filter]);
  // Grouped sections (in Semua/Favorit), ordered like the Konsep categories; the viewer walks this same order.
  const sections = MOOD_CATS.map((c) => ({ c, items: visible.filter((p) => (p.konsepKey || "umum") === c.key) })).filter((s) => s.items.length);
  const ordered = sections.flatMap((s) => s.items);
  const filterCat = MOOD_CATS.find((c) => c.key === filter);

  const pick = (e) => {
    const list = Array.from(e.target.files || []).filter((f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name));
    const skipped = (e.target.files?.length || 0) - list.length;
    e.target.value = "";
    if (skipped > 0) toast.error(`${skipped} file dilewati`, { description: "Hanya file foto (JPG, PNG, WebP) yang bisa ditambahkan." });
    if (list.length) setFiles(list);
  };
  const open = (pin) => {
    setViewIds(ordered.map((p) => p.id));
    setViewIdx(ordered.findIndex((p) => p.id === pin.id));
  };
  const viewList = viewIds.map((id) => pins.find((p) => p.id === id)).filter(Boolean);
  const fav = (pin) => actions.moodboard.update(pin.id, { fav: !pin.fav });

  return (
    <div data-testid="moodboard-page">
      <MoodHero />
      <Sheet>
        <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={pick} data-testid="mood-file-input" />
        <button data-testid="mood-upload-btn" onClick={() => inputRef.current?.click()} className={`${btnPrimary} w-full`}>
          <ImagePlus className="h-4 w-4" /> Upload foto dari perangkat
        </button>
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4" data-testid="mood-filters">
          <button data-testid="mood-filter-all" onClick={() => setFilter("all")} className={chip(filter === "all")}>Semua {pins.length}</button>
          <button data-testid="mood-filter-fav" onClick={() => setFilter("fav")} className={chip(filter === "fav")}>Favorit {pins.filter((p) => p.fav).length}</button>
          {[...usedCats, ...(filterCat && !usedCats.includes(filterCat) ? [filterCat] : [])].map((c) => (
            <button key={c.key} data-testid={`mood-filter-${c.key}`} onClick={() => setFilter(c.key)} className={chip(filter === c.key)}>
              {c.title} {pins.filter((p) => p.konsepKey === c.key).length}
            </button>
          ))}
        </div>
        <div key={filter} className="fade-up space-y-5" data-testid="mood-sections">
          {sections.length === 0 && (
            <Card className="py-10 text-center" data-testid="mood-empty">
              <p className="font-display text-lg font-semibold text-berdua-ink">{filter === "fav" ? "Belum ada favorit" : "Belum ada foto di sini"}</p>
              <p className="mx-auto mt-1 max-w-[260px] text-sm text-berdua-sub">{filter === "fav" ? "Ketuk ikon hati pada foto yang paling kalian suka." : "Upload foto dekor, busana, atau venue impian kalian untuk dibandingkan berdua."}</p>
            </Card>
          )}
          {sections.map(({ c, items }) => (
            <div key={c.key} className="space-y-2.5" data-testid={`mood-section-${c.key}`}>
              <SectionTitle title={c.title} right={`${items.length} foto`} />
              <div className="columns-2 gap-2.5">
                {items.map((p) => <PinCard key={p.id} pin={p} onOpen={open} onFav={fav} />)}
              </div>
            </div>
          ))}
        </div>
      </Sheet>
      <UploadDialog files={files} onClose={() => setFiles(null)} defaultCat={filter !== "all" && filter !== "fav" ? filter : "umum"} />
      <PinViewer list={viewList} index={viewIdx != null && viewList.length ? Math.min(viewIdx, viewList.length - 1) : null} onIndex={setViewIdx} />
    </div>
  );
}
