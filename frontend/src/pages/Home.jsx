import { CountdownHero } from "@/components/home/CountdownHero";
import { JourneyCard } from "@/components/home/JourneyCard";
import { WeekCard } from "@/components/home/WeekCard";
import { AttentionCard, AgendaList, QuickTiles } from "@/components/home/HomeCards";
import { FeatureGrid } from "@/components/home/FeatureGrid";
import { Sheet } from "@/components/layout/PageHeader";

export default function Home() {
  return (
    <div data-testid="home-page">
      <CountdownHero />
      <Sheet>
        <div className="stagger space-y-5">
          <JourneyCard />
          <WeekCard />
          <AttentionCard />
          <AgendaList />
          <QuickTiles />
          <FeatureGrid />
        </div>
      </Sheet>
    </div>
  );
}
