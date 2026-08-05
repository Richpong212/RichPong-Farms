import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Bird } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { AreaTrend, BarTrend } from "@/components/farm/Charts";
import { EmptyState, InfoBanner, KeyValue, PageHeader, SectionCard, StatCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { alertStatusTone, num, prettyDate, severityTone, taskStatusTone, usd } from "@/lib/format";
import { useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/flocks/$flockId")({
  head: () => ({
    meta: [
      { title: "Flock details — RG Farm" },
      {
        name: "description",
        content: "Full flock record: feed, water, health, vaccination, mortality, egg production, expenses, tasks and alerts.",
      },
      { property: "og:title", content: "Flock details — RG Farm" },
      { property: "og:description", content: "Feed, water, health, vaccination, mortality and egg production for one flock." },
    ],
  }),
  component: FlockDetails,
});

const tabs = [
  "overview",
  "feed",
  "water",
  "health",
  "vaccination",
  "mortality",
  "eggs",
  "expenses",
  "tasks",
  "notes",
  "alerts",
] as const;

function FlockDetails() {
  const { flockId } = useParams({ from: "/flocks/$flockId" });
  const store = useStore();
  const flock = store.flocks.find((f) => f.id === flockId);
  const [notes, setNotes] = useState(flock?.notes ?? "");

  if (!flock) {
    return (
      <EmptyState
        icon={Bird}
        title="Flock not found"
        action={
          <Button asChild>
            <Link to="/flocks">Back to flocks</Link>
          </Button>
        }
      />
    );
  }

  const feed = store.feedItems.filter((f) => f.flockId === flock.id);
  const water = store.waterRecords.filter((w) => w.flockId === flock.id);
  const health = store.healthObservations.filter((h) => h.flockId === flock.id);
  const vaccinations = store.vaccinations.filter((v) => v.flockId === flock.id);
  const eggs = store.eggRecords.filter((e) => e.flockId === flock.id);
  const tasks = store.tasks.filter((t) => t.flockId === flock.id);
  const alerts = store.alerts.filter((a) => a.flockId === flock.id);
  const expenses = store.finance.filter((f) => f.farmId === flock.farmId && f.kind === "expense");
  const isLaying = flock.status === "Laying";

  return (
    <>
      <Button variant="ghost" size="sm" className="mb-3" asChild>
        <Link to="/flocks">
          <ArrowLeft className="size-4" /> All flocks
        </Link>
      </Button>

      <PageHeader
        icon={Bird}
        title={flock.name}
        description={`${flock.breed} · ${store.houseName(flock.houseId)} · ${store.farmName(flock.farmId)}`}
        actions={<Badge variant="outline">{flock.status}</Badge>}
      />

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
        <StatCard label="Age" value={`${flock.ageWeeks} weeks`} />
        <StatCard label="Initial birds" value={num(flock.initialBirds)} />
        <StatCard label="Birds alive" value={num(flock.birdsAlive)} tone="success" />
        <StatCard label="Total mortality" value={num(flock.mortality)} tone="warning" />
        <StatCard label="Feed stage" value={flock.feedStage} />
      </div>

      <Tabs defaultValue="overview">
        <div className="-mx-1 overflow-x-auto pb-2">
          <TabsList className="w-max">
            {tabs.map((t) => (
              <TabsTrigger key={t} value={t} className="capitalize">
                {t}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="overview" className="mt-4">
          <SectionCard title="Flock record">
            <KeyValue
              items={[
                { label: "Flock name", value: flock.name },
                { label: "Farm", value: store.farmName(flock.farmId) },
                { label: "Poultry house", value: store.houseName(flock.houseId) },
                { label: "Breed", value: flock.breed },
                { label: "Arrival date", value: prettyDate(flock.arrivalDate) },
                { label: "Current age", value: `${flock.ageWeeks} weeks` },
                { label: "Expected laying date", value: prettyDate(flock.expectedLayingDate) },
                { label: "Purpose", value: flock.purpose },
                { label: "Status", value: flock.status },
              ]}
            />
          </SectionCard>
        </TabsContent>

        <TabsContent value="feed" className="mt-4 space-y-4">
          <SectionCard title="Feed consumption" description="Last 7 days">
            <AreaTrend
              data={store.series.feed}
              series={[
                { key: "kg", name: "Consumed (kg)" },
                { key: "average", name: "Average", dashed: true },
              ]}
            />
          </SectionCard>
          {feed.length === 0 ? (
            <EmptyState title="No feed assigned to this flock" description="Assign feed stock from the Feed module." />
          ) : (
            feed.map((f) => (
              <SectionCard key={f.id} title={f.type}>
                <KeyValue
                  items={[
                    { label: "Bags in stock", value: `${f.bags} bags` },
                    { label: "Bag weight", value: `${f.bagWeightKg} kg` },
                    { label: "Daily consumption", value: `${f.dailyConsumptionKg} kg` },
                    { label: "Average", value: `${f.averageConsumptionKg} kg` },
                    { label: "Supplier", value: f.supplier },
                    { label: "Cost per bag", value: usd(f.costPerBag) },
                  ]}
                />
              </SectionCard>
            ))
          )}
        </TabsContent>

        <TabsContent value="water" className="mt-4 space-y-4">
          <SectionCard title="Water consumption">
            <AreaTrend
              data={store.series.water}
              series={[
                { key: "litres", name: "Litres" },
                { key: "average", name: "Average", dashed: true },
              ]}
            />
          </SectionCard>
          {water.map((w) => (
            <SectionCard key={w.id} title={store.houseName(w.houseId)}>
              <KeyValue
                items={[
                  { label: "Consumed today", value: `${w.consumedTodayL} L` },
                  { label: "Daily average", value: `${w.averageDailyL} L` },
                  { label: "Tank level", value: `${w.tankLevelPct}%` },
                  { label: "Source", value: w.source },
                  { label: "Medication", value: w.medication ?? "None" },
                  { label: "Next cleaning", value: prettyDate(w.nextCleaning) },
                ]}
              />
            </SectionCard>
          ))}
        </TabsContent>

        <TabsContent value="health" className="mt-4 space-y-3">
          {health.length === 0 ? (
            <EmptyState title="No health observations" description="Daily checks recorded for this flock will appear here." />
          ) : (
            health.map((h) => (
              <div key={h.id} className="card-surface p-4">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                  <p className="min-w-0 truncate text-sm font-semibold">{h.signs.join(", ")}</p>
                  <Badge variant="outline">{h.severity}</Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {prettyDate(h.date)} · {h.affectedBirds} birds · {store.staffName(h.staffId)} ·{" "}
                  {h.vetContacted ? "Vet contacted" : "Vet not contacted"}
                </p>
                <p className="mt-2 text-sm">{h.notes}</p>
              </div>
            ))
          )}
        </TabsContent>

        <TabsContent value="vaccination" className="mt-4">
          <SectionCard padded={false}>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vaccine</TableHead>
                    <TableHead>Disease</TableHead>
                    <TableHead>Scheduled</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vaccinations.map((v) => (
                    <TableRow key={v.id}>
                      <TableCell className="font-medium">{v.vaccine}</TableCell>
                      <TableCell>{v.disease}</TableCell>
                      <TableCell>{prettyDate(v.scheduledDate)}</TableCell>
                      <TableCell>{v.method}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{v.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="mortality" className="mt-4 space-y-4">
          <SectionCard title="Mortality trend" description="Birds lost per day">
            <BarTrend data={store.series.mortality} series={[{ key: "birds", name: "Birds" }]} />
          </SectionCard>
          <SectionCard title="Summary">
            <KeyValue
              items={[
                { label: "Total mortality", value: `${flock.mortality} birds` },
                {
                  label: "Mortality rate",
                  value: `${((flock.mortality / flock.initialBirds) * 100).toFixed(2)}%`,
                },
                { label: "Survival rate", value: `${((flock.birdsAlive / flock.initialBirds) * 100).toFixed(2)}%` },
              ]}
            />
          </SectionCard>
        </TabsContent>

        <TabsContent value="eggs" className="mt-4 space-y-4">
          {!isLaying ? (
            <InfoBanner>
              This flock is still in the growing stage. Egg production tracking will begin when laying starts.
            </InfoBanner>
          ) : null}
          {eggs.length > 0 && (
            <SectionCard title="Egg production" description="Recent collections">
              <BarTrend data={store.series.eggs} series={[{ key: "eggs", name: "Eggs" }, { key: "target", name: "Target" }]} />
            </SectionCard>
          )}
        </TabsContent>

        <TabsContent value="expenses" className="mt-4">
          <SectionCard padded={false}>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Reference</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {expenses.map((e) => (
                    <TableRow key={e.id}>
                      <TableCell>{prettyDate(e.date)}</TableCell>
                      <TableCell className="font-medium">{e.category}</TableCell>
                      <TableCell>{e.reference}</TableCell>
                      <TableCell className="num text-right">{usd(e.amount)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="tasks" className="mt-4 space-y-3">
          {tasks.length === 0 ? (
            <EmptyState title="No tasks for this flock" />
          ) : (
            tasks.map((t) => (
              <div key={t.id} className="card-surface grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 p-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{t.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {prettyDate(t.dueDate)} {t.dueTime} · {store.staffName(t.assignedTo)}
                  </p>
                </div>
                <Badge variant="outline" className={taskStatusTone[t.status]}>
                  {t.status}
                </Badge>
              </div>
            ))
          )}
        </TabsContent>

        <TabsContent value="notes" className="mt-4">
          <SectionCard title="Flock notes">
            <Textarea rows={5} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Add a note…" />
            <Button
              className="mt-3"
              disabled={!store.canEdit}
              onClick={() => {
                store.updateFlock(flock.id, { notes });
                toast.success("Notes saved");
              }}
            >
              Save notes
            </Button>
          </SectionCard>
        </TabsContent>

        <TabsContent value="alerts" className="mt-4 space-y-3">
          {alerts.length === 0 ? (
            <EmptyState title="No alert history for this flock" />
          ) : (
            alerts.map((a) => (
              <div key={a.id} className="card-surface p-4">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                  <p className="min-w-0 truncate text-sm font-semibold">{a.title}</p>
                  <div className="flex shrink-0 gap-1.5">
                    <Badge variant="outline" className={severityTone[a.severity]}>
                      {a.severity}
                    </Badge>
                    <Badge variant="outline" className={alertStatusTone[a.status]}>
                      {a.status}
                    </Badge>
                  </div>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {a.category} · {a.createdAt}
                </p>
              </div>
            ))
          )}
        </TabsContent>
      </Tabs>
    </>
  );
}
