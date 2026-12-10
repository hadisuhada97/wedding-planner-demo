export const DAY = 86400000;
export const uid = () => Math.random().toString(36).slice(2, 10);

const dec = (v) => (Math.round(v * 10) / 10).toLocaleString("id-ID");
export const rp = (n) => `Rp ${Math.round(n || 0).toLocaleString("id-ID")}`;
export const jtNum = (n) => {
  const a = Math.abs(n || 0);
  if (a >= 1e6) return `${dec(n / 1e6)} jt`;
  if (a >= 1e3) return `${dec(n / 1e3)} rb`;
  return `${Math.round(n || 0)}`;
};
export const jt = (n) => `Rp ${jtNum(n)}`;
export const sum = (arr, f = (x) => x.amount) => arr.reduce((a, x) => a + (Number(f(x)) || 0), 0);

export const startOfDay = (d) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
};
export const parseISO = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const toISO = (d) => {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
};
export const addDays = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
export const daysUntil = (iso) => Math.round((parseISO(iso) - startOfDay(new Date())) / DAY);
export const monthsUntil = (iso) => Math.max(1, Math.round(daysUntil(iso) / 30.44));
export const fmtLong = (iso) =>
  parseISO(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
export const fmtShort = (iso) =>
  parseISO(iso).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
export const monthKey = (iso) => iso.slice(0, 7);
export const monthLabel = (key) => {
  const [y, m] = key.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("id-ID", { month: "long", year: "numeric" });
};
export const relLabel = (days) => {
  if (days < 0) return `Terlewat ${-days} hari`;
  if (days === 0) return "Hari ini";
  if (days < 28) return `${days} hari lagi`;
  return `${Math.round(days / 30.44)} bln lagi`;
};
