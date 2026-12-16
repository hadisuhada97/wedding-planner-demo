import { sum } from "@/lib/format";

export const GROUP_META = {
  Ibadah: { icon: "sparkles", color: "sage" },
  Busana: { icon: "shirt", color: "rose" },
  Kecantikan: { icon: "flower", color: "lavender" },
  Aksesori: { icon: "gem", color: "gold" },
  Makanan: { icon: "utensils", color: "sage" },
  Lainnya: { icon: "gift", color: "blue" },
};

// Cost of an item: actual price when bought, otherwise its estimate.
export const itemCost = (x) => (x.bought ? Number(x.price) || 0 : Number(x.estimate) || 0);

export const seserahanStats = (items, budget) => {
  const bought = items.filter((x) => x.bought);
  const spent = sum(bought, (x) => x.price);
  const remainingEst = sum(items.filter((x) => !x.bought), (x) => x.estimate);
  const projected = spent + remainingEst;
  const savedVsEstimate = sum(bought, (x) => (x.estimate || 0) - (x.price || 0));
  return {
    count: items.length, boughtCount: bought.length, packedCount: bought.filter((x) => x.packed).length,
    spent, remainingEst, projected, savedVsEstimate,
    budget, budgetLeft: budget - projected,
    pct: items.length ? (bought.length / items.length) * 100 : 0,
  };
};

export const buildSeserahanText = (state, kind) => {
  const { nameA, nameB } = state.profile;
  const items = state.seserahan.filter((x) => kind === "all" || x.kind === kind);
  const title = kind === "hantaran" ? "hantaran balasan" : kind === "seserahan" ? "seserahan" : "seserahan & hantaran";
  const lines = [`Daftar ${title} ${nameA} & ${nameB}`, ""];
  ["seserahan", "hantaran"].forEach((k) => {
    const list = items.filter((x) => x.kind === k);
    if (!list.length) return;
    lines.push(k === "seserahan" ? "*Seserahan*" : "*Hantaran balasan*");
    list.forEach((x, i) => lines.push(`${i + 1}. ${x.bought ? "✅" : "⬜"} ${x.name}${x.qty > 1 ? ` (${x.qty})` : ""}${x.note ? ` — ${x.note}` : ""}`));
    lines.push("");
  });
  const done = items.filter((x) => x.bought).length;
  lines.push(`${done}/${items.length} sudah dibeli`);
  return lines.join("\n");
};
