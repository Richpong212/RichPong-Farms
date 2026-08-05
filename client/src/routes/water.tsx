import { createFileRoute } from "@tanstack/react-router";
import { Droplets } from "lucide-react";
import { toast } from "sonner";

import { AreaTrend } from "@/components/farm/Charts";
import { FilterBar } from "@/components/farm/FilterBar";
import { EmptyState, InfoBanner, PageHeader, SectionCard, StatCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { levelLabel, levelTone, num, prettyDate } from "@/lib/format";
import { useFarmScope, useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/water")({
  head: () => ({
    meta: [
      { title: "Water Management — RG Farm" },
      { name: "description", content: "Monitor water intake, tank levels, cleaning schedules, medication and possible leaks for every poultry house." },
      { property: "og:title", content: "Water Management — RG Farm" },
      { property: "og:description", content: "Monitor water intake, tank levels, cleaning schedules, medication and possible leaks for every poultry house." },
    ],
  }),
  component: Page,
});

function Page() {
  const store = useStore();
  const scope = useFarmScope();
  return (
    <>
      <PageHeader icon={Droplets} title="Water Management" description={store.activeFarm.name} />
      <FilterBar showRange={false} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Consumed today" value={`${num(scope.waterRecords.reduce((s, w) => s + w.consumedTodayL, 0))} L`} icon={Droplets} />
        <StatCard label="Daily average" value={`${num(scope.waterRecords.reduce((s, w) => s + w.averageDailyL, 0))} L`} />
        <StatCard label="Leak alerts" value={scope.waterRecords.filter((w) => w.leakSuspected).length} tone="danger" />
        <StatCard label="Drinkers needing checks" value={scope.waterRecords.filter((w) => w.drinkerStatus !== "good").length} tone="warning" />
      </div>
      <SectionCard title="Water consumption" description="Litres per day vs average" className="mb-4">
        <AreaTrend data={store.series.water} series={[{ key: "litres", name: "Litres" }, { key: "average", name: "Average", dashed: true }]} />
      </SectionCard>
      {scope.waterRecords.length === 0 ? (
        <EmptyState icon={Droplets} title="No water records" description="Water readings for this selection will appear here." />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {scope.waterRecords.map((w) => (
            <article key={w.id} className="card-surface p-5">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                <div className="min-w-0">
                  <h2 className="truncate text-base font-bold">{store.houseName(w.houseId)}</h2>
                  <p className="truncate text-xs text-muted-foreground">{store.flockName(w.flockId)}</p>
                </div>
                <Badge variant="outline" className={levelTone[w.drinkerStatus]}>Drinkers: {levelLabel[w.drinkerStatus]}</Badge>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-xs text-muted-foreground"><span>Tank level</span><span className="num">{w.tankLevelPct}%</span></div>
                <Progress value={w.tankLevelPct} className="mt-1.5 h-2" />
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                {[["Consumed today", `${w.consumedTodayL} L`], ["Average daily", `${w.averageDailyL} L`], ["Source", w.source], ["Last cleaning", prettyDate(w.lastCleaning)], ["Next cleaning", prettyDate(w.nextCleaning)], ["Medication in water", w.medication ?? "None"]].map(([l, v]) => (
                  <div key={l} className="min-w-0"><dt className="text-xs text-muted-foreground">{l}</dt><dd className="num truncate font-semibold">{v}</dd></div>
                ))}
              </dl>
              {w.leakSuspected && <InfoBanner tone="danger">Possible leak detected — inspect drinker lines.</InfoBanner>}
              <p className="mt-3 text-sm text-muted-foreground">{w.qualityNotes}</p>
              {store.canEdit && (
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" onClick={() => { store.updateWaterRecord(w.id, { tankLevelPct: 100 }); toast.success("Tank refilled"); }}>Record refill</Button>
                  <Button size="sm" variant="ghost" onClick={() => { store.updateWaterRecord(w.id, { leakSuspected: !w.leakSuspected }); toast.success("Leak flag updated"); }}>Toggle leak flag</Button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </>
  );
}
