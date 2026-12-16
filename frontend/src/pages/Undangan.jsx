import { useState } from "react";
import { useStore } from "@/store/AppStore";
import { UndanganHero } from "@/components/undangan/UndanganHero";
import { ThemePicker } from "@/components/undangan/ThemePicker";
import { ContentEditor } from "@/components/undangan/ContentEditor";
import { SendList } from "@/components/undangan/SendList";
import { WishesAdmin } from "@/components/undangan/WishesAdmin";
import { Segmented } from "@/components/shared/ui-bits";
import { Sheet } from "@/components/layout/PageHeader";

export default function Undangan() {
  const { state } = useStore();
  const [tab, setTab] = useState("kirim");
  const tabs = [
    { value: "tema", label: "Tema" },
    { value: "isi", label: "Isi" },
    { value: "kirim", label: "Kirim" },
    { value: "ucapan", label: `Ucapan ${(state.wishes || []).length}` },
  ];
  return (
    <div data-testid="undangan-page">
      <UndanganHero />
      <Sheet>
        <Segmented testid="undangan-tabs" options={tabs} value={tab} onChange={setTab} />
        <div key={tab} className="fade-up">
          {tab === "tema" && <ThemePicker />}
          {tab === "isi" && <ContentEditor />}
          {tab === "kirim" && <SendList />}
          {tab === "ucapan" && <WishesAdmin />}
        </div>
      </Sheet>
    </div>
  );
}
