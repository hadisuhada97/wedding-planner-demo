import { useMemo } from "react";
import { useStore } from "@/store/AppStore";

const pad = (n) => String(n).padStart(2, "0");

export const useMonthItems = (y, m) => {
  const { state, d } = useStore();
  return useMemo(() => {
    const key = `${y}-${pad(m + 1)}`;
    const last = new Date(y, m + 1, 0).getDate();
    const items = state.events
      .filter((e) => e.date.startsWith(key))
      .map((e) => ({ id: e.id, date: e.date, title: e.title, type: e.type || "lainnya", time: e.time, location: e.location, note: e.note, source: "event", ref: e }));
    d.pending.filter((t) => t.due.startsWith(key)).forEach((t) => items.push({ id: `t-${t.id}`, date: t.due, title: t.title, type: "tugas", source: "task" }));
    state.installments.forEach((i) =>
      items.push({ id: `i-${i.id}`, date: `${key}-${pad(Math.min(i.day, last))}`, title: `Cicilan · ${i.name}`, type: "cicilan", source: "installment", paid: i.paidMonths.includes(key) }),
    );
    const { weddingDate, nameA, nameB } = state.profile;
    if (weddingDate.startsWith(key)) items.push({ id: "harih", date: weddingDate, title: `Hari-H ${nameA} & ${nameB}`, type: "harih", source: "harih" });
    return items.sort((a, b) => a.date.localeCompare(b.date) || (a.time || "99").localeCompare(b.time || "99"));
  }, [y, m, state.events, state.installments, state.profile, d.pending]);
};
