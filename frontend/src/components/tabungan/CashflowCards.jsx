import { useMemo, useState } from "react";
import { useStore } from "@/store/AppStore";
import { Card } from "@/components/shared/ui-bits";
import { inputCls } from "@/components/shared/FormDialog";
import { jt, jtNum, monthKey, monthLabel, sum } from "@/lib/format";

export const CashflowCard = () => {
  const { state, d } = useStore();
  const months = useMemo(() => [...new Set([d.monthKey, ...state.transactions.map((t) => monthKey(t.date))])].sort().reverse(), [state.transactions, d.monthKey]);
  const [m, setM] = useState(d.monthKey);
  const tx = state.transactions.filter((t) => monthKey(t.date) === m);
  const inc = sum(tx.filter((t) => t.type === "save"));
  const out = sum(tx.filter((t) => t.type === "pay"));
  const max = Math.max(inc, out, 1);
  return (
    <Card data-testid="cashflow-card">
      <h2 className="font-display text-[20px] font-semibold text-berdua-ink">Arus kas</h2>
      <select data-testid="cashflow-month-select" className={`${inputCls} mt-3 font-semibold`} value={m} onChange={(e) => setM(e.target.value)}>
        {months.map((k) => <option key={k} value={k}>{k === d.monthKey ? "Bulan ini" : monthLabel(k)}: +{jtNum(sum(state.transactions.filter((t) => t.type === "save" && monthKey(t.date) === k)))} ditabung</option>)}
      </select>
      <div className="mt-4 space-y-2.5 text-sm">
        <div>
          <div className="flex justify-between"><span className="text-berdua-sub">Masuk (menabung)</span><b className="text-[#2A5B32]" data-testid="cashflow-in">+{jt(inc)}</b></div>
          <div className="mt-1 h-2 rounded-full bg-berdua-soft"><div className="h-full rounded-full bg-[#6E8B6B]" style={{ width: `${(inc / max) * 100}%` }} /></div>
        </div>
        <div>
          <div className="flex justify-between"><span className="text-berdua-sub">Keluar (membayar)</span><b className="text-berdua-rose" data-testid="cashflow-out">−{jt(out)}</b></div>
          <div className="mt-1 h-2 rounded-full bg-berdua-soft"><div className="h-full rounded-full bg-berdua-rose" style={{ width: `${(out / max) * 100}%` }} /></div>
        </div>
        <p className="pt-1 text-xs text-berdua-sub">Bersih bulan ini: <b className="text-berdua-ink">{jt(inc - out)}</b></p>
      </div>
    </Card>
  );
};

export const TopSpending = () => {
  const { d } = useStore();
  const rows = d.cats.filter((c) => c.paid > 0).sort((a, b) => b.paid - a.paid);
  const max = rows[0]?.paid || 1;
  return (
    <Card data-testid="top-spending">
      <h2 className="font-display text-[20px] font-semibold text-berdua-ink">Uang ke mana</h2>
      <div className="mt-1 flex justify-between text-xs text-berdua-sub">
        <span className="font-semibold uppercase tracking-wider">Pengeluaran terbesar</span>
        <span>Total terpakai <b className="text-berdua-ink" data-testid="top-spending-total">{jt(d.spent)}</b></span>
      </div>
      <div className="mt-3 space-y-2.5">
        {rows.length === 0 && <p className="text-sm text-berdua-sub">Belum ada pembayaran.</p>}
        {rows.map((c) => (
          <div key={c.id} className="text-sm">
            <div className="flex justify-between"><span className="text-berdua-ink">{c.name}</span><b className="text-berdua-ink">{jtNum(c.paid)}</b></div>
            <div className="mt-1 h-2 rounded-full bg-berdua-soft"><div className="h-full rounded-full bg-[#A86B6B]" style={{ width: `${(c.paid / max) * 100}%` }} /></div>
          </div>
        ))}
      </div>
    </Card>
  );
};
