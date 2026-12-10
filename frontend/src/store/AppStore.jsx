import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { buildState, defaultKonsep, defaultRundown, defaultSeserahan } from "@/data/seed";
import { STORAGE_KEY } from "@/data/constants";
import { derive } from "@/store/selectors";
import { toISO, uid } from "@/lib/format";

const Ctx = createContext(null);

const load = () => {
  try {
    const s = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (s && !s.rundown) s.rundown = defaultRundown();
    if (s && s.seserahan && !s.seserahan.some((x) => "estimate" in x)) s.seserahan = defaultSeserahan();
    if (s && !s.konsep) s.konsep = defaultKonsep(s.konsepDone > 0);
    if (s && !s.seserahanCategoryId) s.seserahanCategoryId = "mahar";
    return s;
  } catch {
    return null;
  }
};

const makeActions = (setState) => {
  const patch = (key, fn) => setState((s) => ({ ...s, [key]: fn(s[key]) }));
  const list = (key) => ({
    add: (item) => patch(key, (a) => [{ id: uid(), ...item }, ...a]),
    update: (id, changes) => patch(key, (a) => a.map((x) => (x.id === id ? { ...x, ...changes } : x))),
    remove: (id) => patch(key, (a) => a.filter((x) => x.id !== id)),
  });
  return {
    start: (opts) => setState(buildState(opts)),
    reset: () => setState(null),
    updateProfile: (c) => patch("profile", (p) => ({ ...p, ...c })),
    categories: list("categories"),
    transactions: list("transactions"),
    tasks: list("tasks"),
    installments: list("installments"),
    vendors: list("vendors"),
    guests: list("guests"),
    events: list("events"),
    rundown: list("rundown"),
    resetRundown: () => patch("rundown", () => defaultRundown()),
    seserahan: list("seserahan"),
    setSeserahanCategory: (id) => setState((s) => ({ ...s, seserahanCategoryId: id })),
    buySeserahan: (item, { price, date, by, method }) =>
      setState((s) => {
        const txId = uid();
        return {
          ...s,
          seserahan: s.seserahan.map((x) => (x.id === item.id ? { ...x, bought: true, price, txId } : x)),
          transactions: [{ id: txId, type: "pay", amount: price, categoryId: s.seserahanCategoryId, date, by, method, note: `Seserahan: ${item.name}` }, ...s.transactions],
        };
      }),
    unbuySeserahan: (item) =>
      setState((s) => ({
        ...s,
        seserahan: s.seserahan.map((x) => (x.id === item.id ? { ...x, bought: false, price: 0, txId: null } : x)),
        transactions: s.transactions.filter((t) => t.id !== item.txId),
      })),
    setKonsep: (key, value) => patch("konsep", (k) => ({ ...k, [key]: value })),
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
  const actions = useMemo(() => makeActions(setState), []);
  const d = useMemo(() => (state ? derive(state) : null), [state]);
  return <Ctx.Provider value={{ state, actions, d }}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);
