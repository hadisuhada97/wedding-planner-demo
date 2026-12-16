import { BERKAS_GROUPS, RELIGIONS } from "@/data/berkas";

export const checkKey = (religion, id) => `${religion}:${id}`;

// All documents relevant for the current religion + situation flags + custom docs.
export const activeDocs = (berkas) => {
  const rel = RELIGIONS[berkas.religion] || RELIGIONS.islam;
  const flags = berkas.flags || {};
  const base = rel.docs.filter((d) => !d.cond || flags[d.cond]);
  const custom = (berkas.custom || []).map((d) => ({ ...d, custom: true }));
  return [...base, ...custom];
};

export const docKey = (berkas, d) => (d.custom ? `custom:${d.id}` : d.shared ? `common:${d.id}` : checkKey(berkas.religion, d.id));

export const docProgress = (berkas, d) => {
  const c = berkas.checks?.[docKey(berkas, d)] || {};
  if (d.who === "joint") return { done: c.J ? 1 : 0, total: 1, c };
  return { done: (c.A ? 1 : 0) + (c.B ? 1 : 0), total: 2, c };
};

export const berkasStats = (berkas) => {
  const docs = activeDocs(berkas);
  let done = 0;
  let total = 0;
  let complete = 0;
  const person = { A: [0, 0], B: [0, 0] };
  let joint = [0, 0];
  docs.forEach((d) => {
    const p = docProgress(berkas, d);
    done += p.done;
    total += p.total;
    if (p.done === p.total) complete += 1;
    if (d.who === "joint") joint = [joint[0] + p.done, joint[1] + 1];
    else ["A", "B"].forEach((k) => { person[k] = [person[k][0] + (p.c[k] ? 1 : 0), person[k][1] + 1]; });
  });
  return { docs: docs.length, complete, done, total, pct: total ? (done / total) * 100 : 0, person, joint };
};

export const buildBerkasText = (state) => {
  const b = state.berkas;
  const rel = RELIGIONS[b.religion];
  const { nameA, nameB } = state.profile;
  const docs = activeDocs(b);
  const lines = [`Berkas nikah ${nameA} & ${nameB} (${rel.label} · ${rel.office})`, ""];
  BERKAS_GROUPS.forEach((g) => {
    const list = docs.filter((d) => d.group === g.key);
    if (!list.length) return;
    lines.push(`*${g.label}*`);
    list.forEach((d) => {
      const p = docProgress(b, d);
      const mark = p.done === p.total ? "✅" : "⬜";
      const who = d.who === "joint" ? "" : ` (${nameA} ${p.c.A ? "✓" : "✗"} · ${nameB} ${p.c.B ? "✓" : "✗"})`;
      lines.push(`${mark} ${d.title}${who}`);
    });
    lines.push("");
  });
  const s = berkasStats(b);
  lines.push(`${s.complete}/${s.docs} dokumen lengkap`);
  return lines.join("\n");
};
