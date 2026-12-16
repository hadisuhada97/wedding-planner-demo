import { DT_QUESTIONS } from "@/data/deeptalk";
import { DAY, parseISO, toISO, addDays } from "@/lib/format";

export const todayKey = () => toISO(new Date());
export const other = (who) => (who === "A" ? "B" : "A");

const mod = (n, m) => ((n % m) + m) % m;
export const dayIndex = (startedAt, key) => Math.round((parseISO(key) - parseISO(startedAt)) / DAY);

export const questionFor = (dt, key) => {
  const e = dt.answers?.[key];
  if (e?.qid) return DT_QUESTIONS.find((q) => q.id === e.qid) || DT_QUESTIONS[0];
  return DT_QUESTIONS[mod(dayIndex(dt.startedAt, key), DT_QUESTIONS.length)];
};

export const entryStatus = (e) => {
  const a = !!e?.A?.text;
  const b = !!e?.B?.text;
  if (a && b) return "both";
  if (a) return "A";
  if (b) return "B";
  return "none";
};

export const dtStats = (dt) => {
  const answers = dt.answers || {};
  const revealed = Object.values(answers).filter((e) => entryStatus(e) === "both").length;
  const isBoth = (k) => entryStatus(answers[k]) === "both";
  let streak = 0;
  let d = new Date();
  if (!isBoth(toISO(d))) d = addDays(d, -1);
  while (isBoth(toISO(d))) { streak += 1; d = addDays(d, -1); }
  let best = 0;
  let run = 0;
  const start = parseISO(dt.startedAt);
  for (let x = start; x <= new Date(); x = addDays(x, 1)) {
    run = isBoth(toISO(x)) ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return { revealed, streak, best };
};

// Past days (newest first) from startedAt to yesterday.
export const pastDays = (dt) => {
  const out = [];
  const start = parseISO(dt.startedAt);
  for (let d = addDays(new Date(), -1); d >= start; d = addDays(d, -1)) out.push(toISO(d));
  return out;
};
