import { createFileRoute } from "@tanstack/react-router";
import { Egg } from "lucide-react";

import { BarTrend } from "@/components/farm/Charts";
import { FilterBar } from "@/components/farm/FilterBar";
import { EmptyState, InfoBanner, PageHeader, SectionCard, StatCard } from "@/components/farm/Primitives";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { num, prettyDate, usd } from "@/lib/format";
import { useFarmScope, useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/eggs")({
  head: () => ({
    meta: [
      { title: "Egg Production — RG Farm" },
      { name: "description", content: "Record daily egg collections, grading, production percentage, average weight, sales and revenue." },
      { property: "og:title", content: "Egg Production — RG Farm" },
      { property: "og:description", content: "Record daily egg collections, grading, production percentage, average weight, sales and revenue." },
    ],
  }),
  component: Page,
});

function Page() {
  const store = useStore();
  const scope = useFarmScope();
  const layingFlocks = scope.allFlocks.filter((f) => f.status === "Laying");
  const selected = scope.flocks.length ? scope.flocks : scope.allFlocks;
  const growingOnly = selected.length > 0 && selected.every((f) => f.status !== "Laying");
  const latest = scope.eggRecords[scope.eggRecords.length - 1];
  const week = scope.eggRecords.slice(-7);
  const month = scope.eggRecords;

  return (
    <>
      <PageHeader icon={Egg} title="Egg Production" description={store.activeFarm.name} />
      <FilterBar />
      {growingOnly && (
        <div className="mb-4">
          <InfoBanner>This flock is still in the growing stage. Egg production tracking will begin when laying starts.</InfoBanner>
        </div>
      )}
      {latest ? (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 xl:grid-cols-6">
            <StatCard label="Eggs collected today" value={num(growingOnly ? 0 : latest.total)} icon={Egg} />
            <StatCard label="Good eggs" value={num(growingOnly ? 0 : latest.good)} tone="success" />
            <StatCard label="Broken eggs" value={growingOnly ? 0 : latest.broken} tone="danger" />
            <StatCard label="Dirty eggs" value={growingOnly ? 0 : latest.dirty} tone="warning" />
            <StatCard label="Production rate" value={`${growingOnly ? 0 : latest.productionPct}%`} />
            <StatCard label="Average egg weight" value={`${latest.avgWeightG} g`} />
            <StatCard label="Small eggs" value={latest.small} />
            <StatCard label="Medium eggs" value={latest.medium} />
            <StatCard label="Large eggs" value={latest.large} />
            <StatCard label="Weekly production" value={num(week.reduce((s, e) => s + e.total, 0))} />
            <StatCard label="Monthly production" value={num(month.reduce((s, e) => s + e.total, 0))} />
            <StatCard label="Revenue from eggs" value={usd(month.reduce((s, e) => s + e.revenue, 0))} tone="success" />
          </div>

          <SectionCard title="Egg production" description="Daily collection vs target" className="mt-6">
            <BarTrend data={store.series.eggs} series={[{ key: "eggs", name: "Eggs" }, { key: "target", name: "Target" }]} />
          </SectionCard>

          <SectionCard title="Collection history" description={`Historical data from ${layingFlocks.map((f) => f.name).join(", ") || "previous flocks"}`} className="mt-4" padded={false}>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead><TableHead>Flock</TableHead><TableHead>Total</TableHead><TableHead>Good</TableHead>
                    <TableHead>Broken</TableHead><TableHead>Dirty</TableHead><TableHead>Rate</TableHead>
                    <TableHead>Crates sold</TableHead><TableHead className="text-right">Revenue</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[...scope.eggRecords].reverse().map((e) => (
                    <TableRow key={e.id}>
                      <TableCell>{prettyDate(e.date)}</TableCell>
                      <TableCell>{store.flockName(e.flockId)}</TableCell>
                      <TableCell className="num">{num(e.total)}</TableCell>
                      <TableCell className="num">{num(e.good)}</TableCell>
                      <TableCell className="num">{e.broken}</TableCell>
                      <TableCell className="num">{e.dirty}</TableCell>
                      <TableCell className="num">{e.productionPct}%</TableCell>
                      <TableCell className="num">{e.soldCrates}</TableCell>
                      <TableCell className="num text-right">{usd(e.revenue)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </SectionCard>
        </>
      ) : (
        <EmptyState icon={Egg} title="No egg records yet" description="Collections will appear here once a flock starts laying." />
      )}
    </>
  );
}
