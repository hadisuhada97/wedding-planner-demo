import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { buildState, defaultKonsep, defaultMoodboard, defaultRundown, defaultSeserahan, defaultSeserahanBudget } from "@/data/seed";
import { STORAGE_KEY } from "@/data/constants";
import { derive } from "@/store/selectors";
import { toISO, uid } from "@/lib/format";
import { clearImages } from "@/lib/imageStore";
import { SHARED_IDS, defaultBerkas } from "@/data/berkas";
import { defaultInvitation, withInviteData } from "@/data/invitation";
import { defaultDeepTalk } from "@/data/deeptalk";

const Ctx = createContext(null);

const load = () => {
  try {
    const s = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (s && !s.rundown) s.rundown = defaultRundown();
    if (s && !s.konsep) s.konsep = defaultKonsep(s.mode === "sample");
    if (s) migrateSeserahan(s);
    if (s && !s.deeptalk) s.deeptalk = defaultDeepTalk(s.mode === "sample");
    if (s && !s.berkas) s.berkas = defaultBerkas(s.mode === "sample");
    if (s) migrateBerkas(s.berkas);
    if (s && !s.invitation) {
      const sample = s.mode === "sample";
      const { guests, wishes } = withInviteData(s.guests, sample);
      Object.assign(s, { guests, wishes: s.wishes || wishes, invitation: defaultInvitation(s.profile, sample) });
      delete s.invitationStatus;
    }
    if (s && !s.moodboard) s.moodboard = defaultMoodboard(s.mode === "sample");
    return s;
  } catch {
    return null;
  }
};

// Seserahan is tracked separately from Budget: drop any legacy budget transactions and add new fields.
const migrateSeserahan = (s) => {
  if (!s.seserahan || (s.seserahan.length && !s.seserahan.some((x) => "estimate" in x))) s.seserahan = defaultSeserahan(s.mode === "sample");
  const legacyTx = new Set(s.seserahan.map((x) => x.txId).filter(Boolean));
  if (legacyTx.size) s.transactions = s.transactions.filter((t) => !legacyTx.has(t.id));
  s.seserahan = s.seserahan.map(({ txId, ...x }) => ({ kind: "seserahan", qty: 1, by: "A", store: "", boughtDate: null, packed: false, ...x }));
  if (s.seserahanBudget == null) s.seserahanBudget = defaultSeserahanBudget(s.seserahan, s.mode === "sample");
  delete s.seserahanCategoryId;
};

// Move per-religion checks of religion-independent docs to the shared "common:" key.
const migrateBerkas = (b) => {
  Object.keys(b.checks || {}).forEach((k) => {
    const [ns, id] = k.split(":");
    if (ns !== "common" && ns !== "custom" && SHARED_IDS.has(id)) {
      if (ns === b.religion || !b.checks[`common:${id}`]) b.checks[`common:${id}`] = b.checks[k];
      delete b.checks[k];
    }
  });
};

const makeActions = (setState) => {
  const patch = (key, fn) => setState((s) => ({ ...s, [key]: fn(s[key]) }));
  const list = (key) => ({
    add: (item) => patch(key, (a) => [{ id: uid(), ...item }, ...a]),
    update: (id, changes) => patch(key, (a) => a.map((x) => (x.id === id ? { ...x, ...changes } : x))),
    remove: (id) => patch(key, (a) => a.filter((x) => x.id !== id)),
  });
  return {
    start: (opts) => { clearImages(); setState(buildState(opts)); },
    reset: () => { clearImages(); setState(null); },
    moodboard: list("moodboard"),
    setInvitation: (c) => patch("invitation", (v) => ({ ...v, ...c })),
    setInvitationSection: (k, on) => patch("invitation", (v) => ({ ...v, sections: { ...v.sections, [k]: on } })),
    invList: (key) => ({
      add: (item) => patch("invitation", (v) => ({ ...v, [key]: [...v[key], { id: uid(), ...item }] })),
      update: (id, c) => patch("invitation", (v) => ({ ...v, [key]: v[key].map((x) => (x.id === id ? { ...x, ...c } : x)) })),
      remove: (id) => patch("invitation", (v) => ({ ...v, [key]: v[key].filter((x) => x.id !== id) })),
    }),
    markInvite: (guestId, field) =>
      patch("guests", (a) => a.map((g) => (g.id === guestId && !g.invite?.[field] ? { ...g, invite: { ...g.invite, [field]: new Date().toISOString() } } : g))),
    resetInvite: (guestId) => patch("guests", (a) => a.map((g) => (g.id === guestId ? { ...g, invite: {} } : g))),
    submitRsvp: (guestId, { rsvp, attendCount, message }) =>
      setState((s) => {
        const g = s.guests.find((x) => x.id === guestId);
        if (!g) return s;
        const now = new Date().toISOString();
        const guests = s.guests.map((x) => (x.id === guestId
          ? { ...x, rsvp, attendCount: rsvp === "hadir" ? attendCount : 0, invite: { ...x.invite, openedAt: x.invite?.openedAt || now, respondedAt: now } }
          : x));
        let wishes = s.wishes || [];
        if (message) {
          const prev = wishes.find((w) => w.guestId === guestId);
          wishes = prev
            ? wishes.map((w) => (w.guestId === guestId ? { ...w, text: message, rsvp, createdAt: now } : w))
            : [{ id: uid(), guestId, name: g.name, text: message, rsvp, createdAt: now }, ...wishes];
        } else wishes = wishes.map((w) => (w.guestId === guestId ? { ...w, rsvp } : w));
        return { ...s, guests, wishes };
      }),
    addWish: (w) => patch("wishes", (a) => [{ id: uid(), createdAt: new Date().toISOString(), ...w }, ...(a || [])]),
    removeWish: (id) => patch("wishes", (a) => a.filter((w) => w.id !== id)),
    setDtMe: (who) => patch("deeptalk", (d) => ({ ...d, me: who })),
    answerDt: (key, qid, who, text) =>
      patch("deeptalk", (d) => ({ ...d, answers: { ...d.answers, [key]: { ...(d.answers[key] || {}), qid, [who]: { text, at: new Date().toISOString() } } } })),
    reactDt: (key, who, emoji) =>
      patch("deeptalk", (d) => {
        const e = d.answers[key] || {};
        const cur = e.reactions?.[who];
        const { [who]: _old, ...rest } = e.reactions || {};
        return { ...d, answers: { ...d.answers, [key]: { ...e, reactions: cur === emoji ? rest : { ...rest, [who]: emoji } } } };
      }),
    setBerkas: (c) => patch("berkas", (b) => ({ ...b, ...c })),
    setBerkasFlag: (k, v) => patch("berkas", (b) => ({ ...b, flags: { ...b.flags, [k]: v } })),
    toggleBerkas: (key, who) =>
      patch("berkas", (b) => ({ ...b, checks: { ...b.checks, [key]: { ...(b.checks[key] || {}), [who]: !b.checks[key]?.[who] } } })),
    setBerkasNote: (key, note) =>
      patch("berkas", (b) => ({ ...b, checks: { ...b.checks, [key]: { ...(b.checks[key] || {}), note } } })),
    addBerkasCustom: (doc) => patch("berkas", (b) => ({ ...b, custom: [...(b.custom || []), { id: uid(), ...doc }] })),
    updateBerkasCustom: (id, c) => patch("berkas", (b) => ({ ...b, custom: b.custom.map((d) => (d.id === id ? { ...d, ...c } : d)) })),
    removeBerkasCustom: (id) =>
      patch("berkas", (b) => {
        const { [`custom:${id}`]: _drop, ...checks } = b.checks;
        return { ...b, custom: b.custom.filter((d) => d.id !== id), checks };
      }),
    updateProfile: (c) => patch("profile", (p) => ({ ...p, ...c })),
    categories: list("categories"),
    transactions: list("transactions"),
    tasks: list("tasks"),
    installments: list("installments"),
    vendors: list("vendors"),
    guests: {
      ...list("guests"),
      add: (item) => patch("guests", (a) => [{ id: uid(), token: uid() + uid(), invite: {}, ...item }, ...a]),
    },
    events: list("events"),
    rundown: list("rundown"),
    resetRundown: () => patch("rundown", () => defaultRundown()),
    seserahan: list("seserahan"),
    setSeserahanBudget: (n) => setState((s) => ({ ...s, seserahanBudget: Math.max(0, Number(n) || 0) })),
    buySeserahan: (id, { price, date, by, store }) =>
      patch("seserahan", (a) => a.map((x) => (x.id === id ? { ...x, bought: true, price, boughtDate: date, by, store } : x))),
    unbuySeserahan: (id) =>
      patch("seserahan", (a) => a.map((x) => (x.id === id ? { ...x, bought: false, price: 0, boughtDate: null, packed: false } : x))),
    setKonsep: (key, value) => patch("konsep", (k) => ({ ...k, [key]: value })),
    clearKonsep: (key) => patch("konsep", (k) => {
      const { [key]: _drop, ...rest } = k;
      return rest;
    }),
    chooseVendor: (v) =>
      patch("vendors", (a) =>
        a.map((x) => (x.id === v.id ? { ...x, status: "dipilih" } : x.categoryId === v.categoryId && x.status !== "kandidat" ? { ...x, status: "kandidat" } : x)),
      ),
    payVendor: (v, { amount, date, by, method, kind }) =>
      setState((s) => ({
        ...s,
        vendors: s.vendors.map((x) => (x.id === v.id ? { ...x, paid: (x.paid || 0) + amount } : x)),
        transactions: [{ id: uid(), type: "pay", amount, categoryId: v.categoryId, date, by, method, note: `${kind} ${v.name}` }, ...s.transactions],
      })),
    toggleTask: (id) => patch("tasks", (a) => a.map((t) => (t.id === id ? { ...t, done: !t.done } : t))),
    payInstallment: (inst, month) =>
      setState((s) => ({
        ...s,
        installments: s.installments.map((i) => (i.id === inst.id ? { ...i, paidMonths: [...i.paidMonths, month] } : i)),
        transactions: [
          { id: uid(), type: "pay", amount: inst.amount, categoryId: inst.categoryId, date: toISO(new Date()), method: "Transfer", note: inst.name, by: "A" },
          ...s.transactions,
        ],
      })),
    redistribute: (total) =>
      patch("categories", (cats) => {
        const cur = cats.reduce((a, c) => a + c.budget, 0) || 1;
        const next = cats.map((c) => ({ ...c, budget: Math.round((total * c.budget) / cur / 1e5) * 1e5 }));
        const diff = total - next.reduce((a, c) => a + c.budget, 0);
        const idx = Math.max(0, next.findIndex((c) => c.id === "cadangan"));
        const target = idx >= 0 && next[idx].budget + diff >= 0 ? idx : next.reduce((b, c, i) => (c.budget > next[b].budget ? i : b), 0);
        next[target] = { ...next[target], budget: next[target].budget + diff };
        return next;
      }),
  };
};

export function AppStoreProvider({ children }) {
  const [state, setState] = useState(load);
  useEffect(() => {
    if (state) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    else localStorage.removeItem(STORAGE_KEY);
  }, [state]);
  // Keep tabs in sync (e.g. a guest RSVP made in the invitation tab shows up in the planner tab).
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) setState(load());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  const actions = useMemo(() => makeActions(setState), []);
  const d = useMemo(() => (state ? derive(state) : null), [state]);
  return <Ctx.Provider value={{ state, actions, d }}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);
