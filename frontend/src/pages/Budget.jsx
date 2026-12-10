import { useState } from "react";
import { BudgetHero } from "@/components/budget/BudgetHero";
import { BudgetSummary } from "@/components/budget/BudgetSummary";
import { CategoryList } from "@/components/budget/CategoryList";
import { BudgetSettings } from "@/components/budget/BudgetSettings";
import { Segmented } from "@/components/shared/ui-bits";
import { Sheet } from "@/components/layout/PageHeader";

const TABS = [
  { value: "ringkasan", label: "Ringkasan" },
  { value: "kategori", label: "Kategori" },
  { value: "pengaturan", label: "Pengaturan" },
];

export default function Budget() {
  const [tab, setTab] = useState("ringkasan");
  return (
    <div data-testid="budget-page">
      <BudgetHero />
      <Sheet>
        <Segmented testid="budget-tabs" options={TABS} value={tab} onChange={setTab} />
        <div key={tab} className="fade-up">
          {tab === "ringkasan" && <BudgetSummary onOpenCategories={() => setTab("kategori")} />}
          {tab === "kategori" && <CategoryList />}
          {tab === "pengaturan" && <BudgetSettings />}
        </div>
      </Sheet>
    </div>
  );
}
