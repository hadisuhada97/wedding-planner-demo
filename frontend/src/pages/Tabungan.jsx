import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { SavingsHero } from "@/components/tabungan/SavingsHero";
import { TxDialog } from "@/components/tabungan/TxDialog";
import { CashflowCard, TopSpending } from "@/components/tabungan/CashflowCards";
import { InstallmentList } from "@/components/tabungan/InstallmentList";
import { MutasiList } from "@/components/tabungan/MutasiList";
import { Sheet } from "@/components/layout/PageHeader";

const Action = ({ testid, title, sub, icon: Icon, bg, tile, onClick }) => (
  <button data-testid={testid} onClick={onClick} className="flex items-center gap-3 rounded-[20px] p-3.5 text-left transition-transform active:scale-[0.98]" style={{ background: bg }}>
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: tile }}><Icon className="h-5 w-5" /></span>
    <span><b className="block font-display text-[17px] text-berdua-ink">{title}</b><span className="text-[11px] leading-tight text-berdua-sub">{sub}</span></span>
  </button>
);

export default function Tabungan() {
  const [type, setType] = useState(null);
  const [params, setParams] = useSearchParams();
  useEffect(() => {
    if (params.get("aksi") === "menabung") {
      setType("save");
      setParams({}, { replace: true });
    }
  }, [params, setParams]);
  return (
    <div data-testid="tabungan-page">
      <SavingsHero />
      <Sheet>
        <div className="stagger space-y-5">
          <div className="grid grid-cols-2 gap-2.5">
            <Action testid="action-menabung" title="Menabung" sub="Setoran ke pos budget" icon={ArrowDownLeft} bg="#E4ECE2" tile="#6E8B6B" onClick={() => setType("save")} />
            <Action testid="action-membayar" title="Membayar" sub="Vendor atau cicilan" icon={ArrowUpRight} bg="#F3E3E1" tile="#A86B6B" onClick={() => setType("pay")} />
          </div>
          <CashflowCard />
          <InstallmentList />
          <TopSpending />
          <MutasiList />
        </div>
      </Sheet>
      <TxDialog type={type} onOpenChange={setType} />
    </div>
  );
}
