import { createFileRoute } from "@tanstack/react-router";
import { Syringe } from "lucide-react";
import { toast } from "sonner";

import { FilterBar } from "@/components/farm/FilterBar";
import { InfoBanner, PageHeader, SectionCard, StatCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { prettyDate } from "@/lib/format";
import { useFarmScope, useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/vaccination")({
  head: () => ({
    meta: [
      { title: "Vaccination — RG Farm" },
      { name: "description", content: "Vaccination schedule with dosage, administration method, responsible staff and overdue alerts in list or calendar view." },
      { property: "og:title", content: "Vaccination — RG Farm" },
      { property: "og:description", content: "Vaccination schedule with dosage, administration method, responsible staff and overdue alerts in list or calendar view." },
    ],
  }),
  component: Page,
});

function Page() {
  const store = useStore();
  const scope = useFarmScope();
  const overdue = scope.vaccinations.filter((v) => v.status === "Overdue");

  return (
    <>
      <PageHeader icon={Syringe} title="Vaccination" description="Schedule, dosage and completion tracking"
        actions={overdue.length > 0 && (
          <Button variant="outline" onClick={() => { overdue.forEach((v) => store.createAlert({ title: `Vaccination overdue: ${v.vaccine}`, category: "Vaccination", severity: "High", description: `${v.vaccine} for ${store.flockName(v.flockId)} was due ${prettyDate(v.scheduledDate)}.`, houseId: v.houseId, flockId: v.flockId, recommendedAction: "Administer as soon as possible." })); toast.success("Overdue vaccinations raised as alerts"); }}>
            Raise {overdue.length} overdue alert{overdue.length > 1 ? "s" : ""}
          </Button>
        )} />
      <FilterBar showRange={false} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Scheduled" value={scope.vaccinations.filter((v) => v.status === "Scheduled").length} icon={Syringe} />
        <StatCard label="Completed" value={scope.vaccinations.filter((v) => v.status === "Completed").length} tone="success" />
        <StatCard label="Overdue" value={overdue.length} tone="danger" />
        <StatCard label="Diseases covered" value={new Set(scope.vaccinations.map((v) => v.disease)).size} />
      </div>

      {overdue.length > 0 && (
        <div className="mb-4"><InfoBanner tone="danger">{overdue.length} vaccination(s) are overdue and appear in the alert centre.</InfoBanner></div>
      )}

      <Tabs defaultValue="list">
        <TabsList><TabsTrigger value="list">List view</TabsTrigger><TabsTrigger value="calendar">Calendar view</TabsTrigger></TabsList>

        <TabsContent value="list" className="mt-4">
          <SectionCard padded={false}>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader><TableRow>
                  <TableHead>Vaccine</TableHead><TableHead>Disease prevented</TableHead><TableHead>Recommended age</TableHead>
                  <TableHead>Scheduled</TableHead><TableHead>Dosage</TableHead><TableHead>Method</TableHead>
                  <TableHead>Flock</TableHead><TableHead>Responsible</TableHead><TableHead>Status</TableHead><TableHead />
                </TableRow></TableHeader>
                <TableBody>
                  {scope.vaccinations.map((v) => (
                    <TableRow key={v.id}>
                      <TableCell className="font-semibold">{v.vaccine}</TableCell>
                      <TableCell>{v.disease}</TableCell>
                      <TableCell>{v.recommendedAge}</TableCell>
                      <TableCell>{prettyDate(v.scheduledDate)}</TableCell>
                      <TableCell>{v.dosage}</TableCell>
                      <TableCell>{v.method}</TableCell>
                      <TableCell>{store.flockName(v.flockId)}</TableCell>
                      <TableCell>{store.staffName(v.staffId)}</TableCell>
                      <TableCell><Badge variant="outline" className={v.status === "Overdue" ? "border-destructive/25 bg-destructive/10 text-destructive" : v.status === "Completed" ? "border-success/30 bg-success/12 text-success" : ""}>{v.status}</Badge></TableCell>
                      <TableCell>
                        {v.status !== "Completed" && store.canEdit && (
                          <Button size="sm" variant="ghost" onClick={() => { store.updateVaccination(v.id, { status: "Completed" }); toast.success(`${v.vaccine} marked completed`); }}>Mark done</Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="calendar" className="mt-4">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {scope.vaccinations.map((v) => (
              <article key={v.id} className="card-surface p-4">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{prettyDate(v.scheduledDate)}</p>
                <h2 className="mt-1 truncate text-sm font-bold">{v.vaccine}</h2>
                <p className="text-xs text-muted-foreground">{v.disease} · {v.method}</p>
                <p className="mt-2 text-xs text-muted-foreground">{store.flockName(v.flockId)} · {store.houseName(v.houseId)}</p>
                <Badge variant="outline" className="mt-3">{v.status}</Badge>
                {v.notes && <p className="mt-2 text-xs text-muted-foreground">{v.notes}</p>}
              </article>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </>
  );
}
