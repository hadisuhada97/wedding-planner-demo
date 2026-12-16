import { KONSEP_DEFS, STAGES, WEEK_LABELS } from "@/data/constants";
import { DAY, addDays, daysUntil, monthKey, monthsUntil, parseISO, startOfDay, sum, toISO } from "@/lib/format";

const weekInfo = (saves) => {
  const today = startOfDay(new Date());
  const monday = addDays(today, -((today.getDay() + 6) % 7));
  const days = WEEK_LABELS.map((label, i) => {
    const iso = toISO(addDays(monday, i));
    const by = [...new Set(saves.filter((t) => t.date === iso).map((t) => t.by))];
    return { iso, label, by, isToday: iso === toISO(today), isFuture: addDays(monday, i) > today };
  });
  let streak = 0;
  for (let k = 0; k < 104; k += 1) {
    const ws = toISO(addDays(monday, -7 * k));
    const we = toISO(addDays(monday, -7 * k + 7));
    const has = saves.some((t) => t.date >= ws && t.date < we);
    if (has) streak += 1;
    else if (k > 0) break;
  }
  return { days, streak, savedThisWeek: days.some((d) => d.by.length) };
};

export function derive(state) {
  const { profile, categories, transactions, tasks, installments, vendors, guests, events, seserahan } = state;
  const now = new Date();
  const mk = monthKey(toISO(now));
  const saves = transactions.filter((t) => t.type === "save");
  const pays = transactions.filter((t) => t.type === "pay");
  const target = sum(categories, (c) => c.budget);
  const collected = sum(saves);
  const spent = sum(pays);
  const cats = categories.map((c) => ({
    ...c,
    filled: sum(saves.filter((t) => t.categoryId === c.id)),
    paid: sum(pays.filter((t) => t.categoryId === c.id)),
  }));
  const remaining = Math.max(0, target - collected);
  const monthsLeft = monthsUntil(profile.weddingDate);
  const daysLeft = Math.max(0, Math.floor((parseISO(profile.weddingDate) - now) / DAY));
  const perMonth = Math.ceil(remaining / monthsLeft / 1e5) * 1e5;
  const perA = Math.min(perMonth, Math.ceil((perMonth * profile.shareA) / 100 / 5e4) * 5e4);
  const monthSaved = sum(saves.filter((t) => monthKey(t.date) === mk));
  const monthPaid = sum(pays.filter((t) => monthKey(t.date) === mk));
  const pct = target ? Math.min(100, (collected / target) * 100) : 0;
  const span = parseISO(profile.weddingDate) - parseISO(profile.startDate);
  const elapsed = span > 0 ? Math.min(1, Math.max(0, (now - parseISO(profile.startDate)) / span)) : 0;
  const taskList = tasks.map((t) => ({ ...t, days: daysUntil(t.due) })).sort((a, b) => a.days - b.days);
  const pending = taskList.filter((t) => !t.done);
  const stageIdx = pending.length ? Math.min(...pending.map((t) => t.stage)) : STAGES.length - 1;
  const overdue = pending.filter((t) => t.days < 0);
  const unpaidInstallments = installments.filter((i) => !i.paidMonths.includes(mk));
  return {
    target, collected, spent, cats, remaining, monthsLeft, daysLeft, perMonth, perA, perB: perMonth - perA,
    monthKey: mk, monthSaved, monthPaid, monthShort: Math.max(0, perMonth - monthSaved), pct,
    onTrack: collected >= target * elapsed * 0.9,
    taskList, pending, doneCount: tasks.length - pending.length, stageIdx, nextTask: pending[0], overdue,
    sortedTx: [...transactions].sort((a, b) => b.date.localeCompare(a.date)),
    week: weekInfo(saves),
    unpaidInstallments,
    vendorsUnpaid: vendors.filter((v) => (v.status || "dipilih") === "dipilih" && v.price > v.paid).length,
    guestsPending: guests.filter((g) => g.rsvp === "pending").length,
    upcoming: events.filter((e) => daysUntil(e.date) >= 0).sort((a, b) => a.date.localeCompare(b.date)),
    seserahanBought: seserahan.filter((s) => s.bought).length,
    konsepDone: KONSEP_DEFS.filter((k) => state.konsep?.[k.key]?.choice).length,
    catName: (id) => categories.find((c) => c.id === id)?.name || "Umum",
  };
}
