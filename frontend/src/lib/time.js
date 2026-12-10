export const toMin = (t) => {
  const [h, m] = (t || "00:00").split(":").map(Number);
  return h * 60 + m;
};
export const fromMin = (n) => {
  const v = ((n % 1440) + 1440) % 1440;
  return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`;
};
export const dotTime = (t) => t.replace(":", ".");
export const fmtDuration = (min) => {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return [h && `${h} jam`, m && `${m} menit`].filter(Boolean).join(" ") || "0 menit";
};
