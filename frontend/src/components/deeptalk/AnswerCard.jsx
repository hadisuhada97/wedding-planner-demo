import { useEffect, useState } from "react";
import { Lock, MessageCircle, Pencil, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { DT_REACTIONS, DT_TOPICS } from "@/data/deeptalk";
import { COLORS } from "@/data/constants";
import { entryStatus, other, questionFor } from "@/components/deeptalk/dtUtils";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { inputCls } from "@/components/shared/FormDialog";
import { fmtLong } from "@/lib/format";
import { cn } from "@/lib/utils";

const time = (iso) => (iso ? new Date(iso).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : "");

const Bubble = ({ name, ans, mine, reaction, onReact, canReact, testid, action }) => (
  <div className={cn("fade-up rounded-[20px] p-3.5", mine ? "bg-[#F3E3E1]" : "bg-[#ECE5F1]")} data-testid={testid}>
    <div className="flex items-center justify-between">
      <p className="text-xs font-bold text-berdua-ink">{name}{mine && " (kamu)"}</p>
      <div className="flex items-center gap-1.5"><p className="text-[10px] text-berdua-sub">{time(ans.at)}</p>{action}</div>
    </div>
    <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-berdua-ink">{ans.text}</p>
    {(canReact || reaction) && (
      <div className="mt-2 flex items-center gap-1">
        {canReact ? DT_REACTIONS.map((r) => (
          <button key={r} data-testid={`${testid}-react-${r}`} onClick={() => onReact(r)}
            className={cn("grid h-8 w-8 place-items-center rounded-full text-base transition-transform hover:scale-110", reaction === r ? "bg-white shadow" : "opacity-60 hover:opacity-100")}>{r}</button>
        )) : <span className="rounded-full bg-white px-2 py-0.5 text-sm shadow-sm" data-testid={`${testid}-reaction`}>{reaction}</span>}
      </div>
    )}
  </div>
);

const Locked = ({ name, waiting, testid }) => (
  <div className="relative overflow-hidden rounded-[20px] bg-[#ECE5F1] p-3.5" data-testid={testid}>
    <p className="text-xs font-bold text-berdua-ink">{name}</p>
    <div className="mt-1 space-y-1.5 blur-[3px]" aria-hidden>
      <div className="h-3 w-11/12 rounded bg-[#C9BBD6]" />
      <div className="h-3 w-3/4 rounded bg-[#C9BBD6]" />
    </div>
    <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-[#6B5585]"><Lock className="h-3 w-3" />{waiting ? `Menunggu ${name} menjawab…` : `Jawaban ${name} terbuka setelah kamu menjawab`}</p>
  </div>
);

export const AnswerCard = ({ dateKey, isToday }) => {
  const { state, actions } = useStore();
  const dt = state.deeptalk;
  const me = dt.me;
  const partner = other(me);
  const names = { A: state.profile.nameA, B: state.profile.nameB };
  const q = questionFor(dt, dateKey);
  const topic = DT_TOPICS[q.topic];
  const e = dt.answers?.[dateKey] || {};
  const st = entryStatus(e);
  const mine = e[me];
  const theirs = e[partner];
  const [text, setText] = useState("");
  const [editing, setEditing] = useState(false);
  useEffect(() => { setText(""); setEditing(false); }, [me, dateKey]);

  const submit = () => {
    if (text.trim().length < 2) return toast.error("Tulis jawabanmu dulu");
    actions.answerDt(dateKey, q.id, me, text.trim());
    setEditing(false);
    if (theirs?.text) toast.success("Jawaban kalian terbuka!", { description: "Baca jawaban pasanganmu dan beri reaksi." });
    else toast.success("Jawaban dikunci", { description: `Terbuka setelah ${names[partner]} menjawab.` });
  };
  const remind = `https://wa.me/?text=${encodeURIComponent(`${names[partner]}, aku sudah jawab Deep Talk hari ini: "${q.q}" — giliranmu ya, jawabanku baru kebuka setelah kamu jawab 💕`)}`;
  const c = COLORS[topic.color] || COLORS.lavender;

  return (
    <div className="space-y-3 rounded-[24px] border border-berdua-line/70 bg-white p-4 shadow-[0_2px_14px_rgba(43,33,30,0.05)]" data-testid={`dt-card-${dateKey}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full px-2.5 py-1 text-[11px] font-bold" style={{ background: c.bg, color: c.fg }} data-testid="dt-topic">{topic.label}</span>
        <span className="text-[11px] font-semibold text-berdua-sub">{isToday ? "Hari ini" : fmtLong(dateKey)}</span>
      </div>
      <p className="font-display text-[22px] font-semibold leading-snug text-berdua-ink" data-testid="dt-question">{q.q}</p>

      {st === "both" ? (
        <div className="space-y-2.5" data-testid="dt-revealed">
          {["A", "B"].map((w) => (
            <Bubble key={w} name={names[w]} ans={e[w]} mine={w === me} testid={`dt-answer-${w}`}
              reaction={e.reactions?.[other(w)]} canReact={w !== me} onReact={(r) => actions.reactDt(dateKey, me, r)} />
          ))}
          <div className="flex gap-2 rounded-2xl bg-berdua-cream p-3 text-xs leading-relaxed text-berdua-sub" data-testid="dt-follow">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-berdua-rose" /> <span><b className="text-berdua-ink">Bahas lebih lanjut:</b> {topic.follow}</span>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          {mine?.text && !editing ? (
            <Bubble name={names[me]} ans={mine} mine testid={`dt-answer-${me}`}
              action={<button data-testid="dt-edit-btn" onClick={() => { setText(mine.text); setEditing(true); }} className="grid h-7 w-7 place-items-center rounded-full bg-white/80 text-berdua-sub hover:text-berdua-ink" aria-label="Ubah jawaban"><Pencil className="h-3.5 w-3.5" /></button>} />
          ) : (
            <div className="space-y-2" data-testid="dt-form">
              <textarea data-testid="dt-input" rows={4} value={text} onChange={(ev) => setText(ev.target.value)} placeholder={`Jawab sebagai ${names[me]}…`} className={`${inputCls} h-auto py-2.5`} />
              <div className="flex gap-2">
                {editing && <button data-testid="dt-cancel-btn" onClick={() => { setEditing(false); setText(""); }} className={btnGhost}>Batal</button>}
                <button data-testid="dt-submit-btn" onClick={submit} className={`${btnPrimary} flex-1`}><Lock className="h-4 w-4" /> {editing ? "Simpan perubahan" : "Kunci jawaban"}</button>
              </div>
            </div>
          )}
          {theirs?.text ? <Locked name={names[partner]} testid="dt-locked" /> : (
            <div className="space-y-2">
              <Locked name={names[partner]} waiting testid="dt-waiting" />
              {mine?.text && isToday && (
                <a href={remind} target="_blank" rel="noreferrer" data-testid="dt-remind-btn" className="flex h-10 items-center justify-center gap-2 rounded-full border border-[#25A35A] text-xs font-semibold text-[#1e8a4c] hover:bg-[#EBF4EC]">
                  <MessageCircle className="h-4 w-4" /> Ingatkan {names[partner]} lewat WhatsApp
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
