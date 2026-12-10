import { RUNDOWN_SESSIONS } from "@/data/constants";
import { parseISO } from "@/lib/format";
import { dotTime, fromMin, toMin } from "@/lib/time";

export const sortRundown = (list) => [...list].sort((a, b) => toMin(a.time) - toMin(b.time));
export const endOf = (it) => fromMin(toMin(it.time) + (Number(it.duration) || 0));

export const longDay = (iso) =>
  parseISO(iso).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export const buildRundownText = (state, { session = "all", withDetail = true } = {}) => {
  const { nameA, nameB, weddingDate, hashtag } = state.profile;
  const rows = sortRundown(state.rundown).filter((r) => session === "all" || r.session === session);
  const sessions = RUNDOWN_SESSIONS.filter((s) => rows.some((r) => r.session === s));
  const lines = [`*Rundown Hari-H ${nameA} & ${nameB}*`, `${longDay(weddingDate)} · ${hashtag}`, ""];
  sessions.forEach((s) => {
    lines.push(`— ${s.toUpperCase()} —`);
    rows.filter((r) => r.session === s).forEach((r) => {
      const detail = withDetail ? [r.pic && `PIC: ${r.pic}`, r.location && `📍 ${r.location}`].filter(Boolean).join(" · ") : "";
      lines.push(`${dotTime(r.time)}–${dotTime(endOf(r))}  ${r.title}${detail ? `\n      ${detail}` : ""}`);
    });
    lines.push("");
  });
  lines.push("Mohon hadir tepat waktu ya. Terima kasih 🤍");
  return lines.join("\n");
};
