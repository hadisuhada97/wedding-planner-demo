import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { DT_TOPICS } from "@/data/deeptalk";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { AnswerCard } from "@/components/deeptalk/AnswerCard";
import { DtHero } from "@/components/deeptalk/DtHero";
import { entryStatus, pastDays, questionFor, todayKey } from "@/components/deeptalk/dtUtils";
import { Card, SectionTitle } from "@/components/shared/ui-bits";
import { Sheet } from "@/components/layout/PageHeader";
import { fmtShort } from "@/lib/format";
import { cn } from "@/lib/utils";

const chip = (on) => cn("shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors", on ? "border-berdua-ink bg-berdua-ink text-white" : "border-berdua-line bg-white text-berdua-sub");

export default function DeepTalk() {
  const { state } = useStore();
  const dt = state.deeptalk;
  const [topic, setTopic] = useState("all");
  const [open, setOpen] = useState(null);
  const names = { A: state.profile.nameA, B: state.profile.nameB };
  const days = pastDays(dt).map((k) => ({ k, q: questionFor(dt, k), st: entryStatus(dt.answers?.[k]) }));
  const shown = days.filter((d) => topic === "all" || d.q.topic === topic);
  const usedTopics = Object.keys(DT_TOPICS).filter((t) => days.some((d) => d.q.topic === t));
  const label = (st) => (st === "both" ? ["Terbuka", "bg-[#EBF4EC] text-[#2A5B32]"] : st === "none" ? ["Terlewat", "bg-[#F1ECE8] text-berdua-sub"] : [`Hanya ${names[st]}`, "bg-[#FBF3DC] text-[#705315]"]);

  return (
    <div data-testid="deeptalk-page">
      <DtHero />
      <Sheet>
        <AnswerCard dateKey={todayKey()} isToday />
        <p className="px-2 text-center text-[11px] text-berdua-sub">Demo di satu perangkat: pilih nama di atas sesuai siapa yang sedang menjawab.</p>
        <div className="space-y-2.5" data-testid="dt-archive">
          <SectionTitle title="Arsip obrolan" right={`${days.length} hari`} />
          {usedTopics.length > 1 && (
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
              <button data-testid="dt-topic-all" onClick={() => setTopic("all")} className={chip(topic === "all")}>Semua</button>
              {usedTopics.map((t) => <button key={t} data-testid={`dt-topic-${t}`} onClick={() => setTopic(t)} className={chip(topic === t)}>{DT_TOPICS[t].label}</button>)}
            </div>
          )}
          {shown.length === 0 && <Card className="py-8 text-center text-sm text-berdua-sub" data-testid="dt-archive-empty">Arsip muncul mulai besok. Jawab pertanyaan hari ini dulu, ya.</Card>}
          {shown.length > 0 && <Card className="divide-y divide-berdua-line/70 overflow-hidden p-0">
            {shown.map(({ k, q, st }) => {
              const [l, cls] = label(st);
              return (
                <button key={k} onClick={() => setOpen(k)} data-testid={`dt-archive-${k}`} className="flex w-full items-center gap-3 p-3.5 text-left hover:bg-berdua-soft/50">
                  <div className="w-11 shrink-0 text-center"><p className="text-[11px] font-bold text-berdua-sub">{fmtShort(k)}</p></div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm font-semibold text-berdua-ink">{q.q}</p>
                    <span className={cn("mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold", cls)}>{l}</span>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-berdua-sub" />
                </button>
              );
            })}
          </Card>}
        </div>
      </Sheet>
      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent data-testid="dt-archive-dialog" className="max-h-[90vh] w-[calc(100%-2rem)] max-w-[440px] overflow-y-auto rounded-[24px] border-none bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">Deep Talk {open}</DialogTitle>
          <DialogDescription className="sr-only">Jawaban Deep Talk</DialogDescription>
          {open && <AnswerCard dateKey={open} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
