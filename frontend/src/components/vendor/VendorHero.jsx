import { useStore } from "@/store/AppStore";
import { Hero, PageHeader } from "@/components/layout/PageHeader";
import { BackPill, isChosen, vendorStatus } from "@/components/vendor/vendorUtils";
import { jt, sum } from "@/lib/format";

export const VendorHero = () => {
  const { state } = useStore();
  const chosen = state.vendors.filter(isChosen);
  const total = sum(chosen, (v) => v.price);
  const paid = sum(chosen, (v) => Math.min(v.paid, v.price));
  const count = (k) => chosen.filter((v) => vendorStatus(v).key === k).length;
  const pct = total ? (paid / total) * 100 : 0;
  return (
    <Hero bg="linear-gradient(165deg,#6B4A2E 0%,#8B6A3E 55%,#A9874F 100%)" testid="vendor-hero">
      <PageHeader title="Vendor" />
      <BackPill />
      <div className="px-5 pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">Total kontrak vendor terpilih</p>
        <p className="font-display text-[44px] font-semibold leading-tight" data-testid="vendor-total">{jt(total)}</p>
        <div className="mt-2 flex justify-between text-sm">
          <div><p className="text-xs text-white/75">Sudah dibayar</p><p className="font-bold" data-testid="vendor-paid">{jt(paid)}</p></div>
          <div className="text-right"><p className="text-xs text-white/75">Sisa tagihan</p><p className="font-bold" data-testid="vendor-remaining">{jt(total - paid)}</p></div>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/20">
          <div className="h-full rounded-full bg-[#F2DDB0] transition-[width] duration-700" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5 text-xs font-semibold" data-testid="vendor-status-chips">
          <span className="rounded-full bg-white/15 px-2.5 py-1">{chosen.length} vendor terpilih</span>
          <span className="rounded-full bg-white/15 px-2.5 py-1">{count("lunas")} lunas</span>
          <span className="rounded-full bg-white/15 px-2.5 py-1">{count("dp")} sudah DP</span>
          <span className="rounded-full bg-white/15 px-2.5 py-1">{count("belum")} belum bayar</span>
        </div>
      </div>
    </Hero>
  );
};
