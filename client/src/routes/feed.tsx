import { createFileRoute } from "@tanstack/react-router";
import { Plus, Wheat } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { AreaTrend } from "@/components/farm/Charts";
import { FilterBar } from "@/components/farm/FilterBar";
import { EmptyState, InfoBanner, PageHeader, SectionCard, StatCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { feedTypes } from "@/lib/mock/data";
import { levelLabel, levelTone, num, prettyDate, stockStatus, usd } from "@/lib/format";
import { useFarmScope, useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/feed")({
  head: () => ({
    meta: [
      { title: "Feed Management — RG Farm" },
      {
        name: "description",
        content: "Track feed stock, daily consumption, suppliers and stage transitions with a gradual mixing plan for each flock.",
      },
      { property: "og:title", content: "Feed Management — RG Farm" },
      { property: "og:description", content: "Feed stock, consumption and stage transition plans for every flock." },
    ],
  }),
  component: FeedPage,
});

function FeedPage() {
  const store = useStore();
  const scope = useFarmScope();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ type: "Starter feed", bags: "20", supplier: "", costPerBag: "34" });

  const totalBags = scope.feedItems.reduce((s, f) => s + f.bags, 0);
  const dailyKg = scope.feedItems.reduce((s, f) => s + f.dailyConsumptionKg, 0);

  const create = () => {
    if (!form.type || !form.supplier.trim()) {
      toast.error("Feed type and supplier are required");
      return;
    }
    store.createFeedItem({
      farmId: store.activeFarmId,
      type: form.type,
      bags: Number(form.bags) || 0,
      bagWeightKg: 50,
      dailyConsumptionKg: 0,
      averageConsumptionKg: 0,
      supplier: form.supplier,
      costPerBag: Number(form.costPerBag) || 0,
      lastPurchase: "2026-07-25",
      nextPurchase: "—",
      minimumBags: 10,
    });
    setOpen(false);
    toast.success("Feed stock added");
  };

  return (
    <>
      <PageHeader
        icon={Wheat}
        title="Feed Management"
        description={`${store.activeFarm.name} · stock, consumption and stage transitions`}
        actions={
          store.canEdit && (
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="size-4" /> Add feed stock
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add feed stock</DialogTitle>
                  <DialogDescription>Record a delivery or opening stock count.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <Label>Feed type</Label>
                    <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {feedTypes.map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="bags">Bags</Label>
                    <Input
                      id="bags"
                      type="number"
                      value={form.bags}
                      onChange={(e) => setForm({ ...form, bags: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="sup">Supplier</Label>
                    <Input
                      id="sup"
                      value={form.supplier}
                      onChange={(e) => setForm({ ...form, supplier: e.target.value })}
                      placeholder="Ashanti Feeds Ltd"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cost">Cost per bag (USD)</Label>
                    <Input
                      id="cost"
                      type="number"
                      value={form.costPerBag}
                      onChange={(e) => setForm({ ...form, costPerBag: e.target.value })}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={create}>Add stock</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )
        }
      />

      <FilterBar showRange={false} />

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Bags in store" value={totalBags} icon={Wheat} tone={totalBags < 30 ? "warning" : "default"} />
        <StatCard label="Consumed today" value={`${num(dailyKg, 1)} kg`} />
        <StatCard label="Feed types" value={scope.feedItems.length} />
        <StatCard
          label="Stock value"
          value={usd(scope.feedItems.reduce((s, f) => s + f.bags * f.costPerBag, 0))}
        />
      </div>

      <Tabs defaultValue="stock">
        <TabsList>
          <TabsTrigger value="stock">Stock</TabsTrigger>
          <TabsTrigger value="schedule">Feed schedule</TabsTrigger>
          <TabsTrigger value="transition">Transitions</TabsTrigger>
        </TabsList>

        <TabsContent value="stock" className="mt-4 space-y-4">
          <SectionCard title="Feed consumption" description="Daily kilograms vs average">
            <AreaTrend
              data={store.series.feed}
              series={[
                { key: "kg", name: "Consumed (kg)" },
                { key: "average", name: "Average", dashed: true },
              ]}
            />
          </SectionCard>

          {scope.feedItems.length === 0 ? (
            <EmptyState icon={Wheat} title="No feed recorded" description="Add feed stock to start tracking." />
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {scope.feedItems.map((f) => {
                const level = stockStatus(f.bags, f.minimumBags);
                const daysLeft =
                  f.dailyConsumptionKg > 0
                    ? Math.floor((f.bags * f.bagWeightKg) / f.dailyConsumptionKg)
                    : null;
                return (
                  <article key={f.id} className="card-surface p-5">
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                      <div className="min-w-0">
                        <h2 className="truncate text-base font-bold">{f.type}</h2>
                        <p className="truncate text-xs text-muted-foreground">
                          {store.farmName(f.farmId)} · {f.flockId ? store.flockName(f.flockId) : "Unassigned"}
                        </p>
                      </div>
                      <Badge variant="outline" className={levelTone[level]}>
                        {levelLabel[level]}
                      </Badge>
                    </div>

                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Stock vs minimum ({f.minimumBags} bags)</span>
                        <span className="num">{f.bags} bags</span>
                      </div>
                      <Progress value={Math.min(100, (f.bags / (f.minimumBags * 2)) * 100)} className="mt-1.5 h-2" />
                    </div>

                    <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                      {[
                        ["Bag weight", `${f.bagWeightKg} kg`],
                        ["Total stock", `${num(f.bags * f.bagWeightKg)} kg`],
                        ["Daily consumption", `${f.dailyConsumptionKg} kg`],
                        ["Average consumption", `${f.averageConsumptionKg} kg`],
                        ["Days remaining", daysLeft === null ? "—" : `${daysLeft} days`],
                        ["Cost per bag", usd(f.costPerBag)],
                        ["Supplier", f.supplier],
                        ["Last purchase", prettyDate(f.lastPurchase)],
                        ["Next expected purchase", prettyDate(f.nextPurchase)],
                        ["Minimum stock", `${f.minimumBags} bags`],
                      ].map(([label, value]) => (
                        <div key={label} className="min-w-0">
                          <dt className="text-xs text-muted-foreground">{label}</dt>
                          <dd className="num truncate font-semibold">{value}</dd>
                        </div>
                      ))}
                    </dl>

                    {store.canEdit && (
                      <div className="mt-4 flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            store.updateFeedItem(f.id, { bags: f.bags + 10 });
                            toast.success(`10 bags added to ${f.type}`);
                          }}
                        >
                          Record delivery (+10)
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            store.updateFeedItem(f.id, { bags: Math.max(0, f.bags - 1) });
                            toast.success("1 bag issued to house");
                          }}
                        >
                          Issue 1 bag
                        </Button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="schedule" className="mt-4">
          <SectionCard title="Feed schedule" description="When each flock should move between stages" padded={false}>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Flock</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Current stage</TableHead>
                    <TableHead>Next stage</TableHead>
                    <TableHead>Recommended date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scope.allFlocks.map((flock) => {
                    const transition = scope.feedTransitions.find((t) => t.flockId === flock.id);
                    return (
                      <TableRow key={flock.id}>
                        <TableCell className="font-medium">{flock.name}</TableCell>
                        <TableCell className="num">{flock.ageWeeks}w</TableCell>
                        <TableCell>{flock.feedStage}</TableCell>
                        <TableCell>{transition?.next ?? "—"}</TableCell>
                        <TableCell>
                          {transition ? prettyDate(transition.recommendedDate) : "No change planned"}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="transition" className="mt-4 space-y-4">
          <InfoBanner>
            Gradual mixing percentages are dummy recommendations. Edit them to match your veterinarian's advice.
          </InfoBanner>
          {scope.feedTransitions.map((t) => (
            <SectionCard
              key={t.id}
              title={`${store.flockName(t.flockId)} · ${t.current} → ${t.next}`}
              description={`Recommended from ${prettyDate(t.recommendedDate)}`}
              actions={<Badge variant="outline">{t.status}</Badge>}
            >
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Day</TableHead>
                      <TableHead>Current feed</TableHead>
                      <TableHead>New feed</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {t.plan.map((step, i) => (
                      <TableRow key={step.day}>
                        <TableCell className="font-medium">Day {step.day}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            className="w-24"
                            value={step.currentPct}
                            disabled={!store.canEdit}
                            onChange={(e) => {
                              const plan = t.plan.map((p, idx) =>
                                idx === i ? { ...p, currentPct: Number(e.target.value) } : p,
                              );
                              store.updateTransition(t.id, { plan });
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            className="w-24"
                            value={step.newPct}
                            disabled={!store.canEdit}
                            onChange={(e) => {
                              const plan = t.plan.map((p, idx) =>
                                idx === i ? { ...p, newPct: Number(e.target.value) } : p,
                              );
                              store.updateTransition(t.id, { plan });
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="mt-4">
                <Label htmlFor={`notes-${t.id}`}>Notes</Label>
                <Textarea
                  id={`notes-${t.id}`}
                  rows={2}
                  value={t.notes ?? ""}
                  disabled={!store.canEdit}
                  onChange={(e) => store.updateTransition(t.id, { notes: e.target.value })}
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  size="sm"
                  disabled={!store.canEdit}
                  onClick={() => {
                    store.updateTransition(t.id, { status: "In progress" });
                    toast.success("Transition started");
                  }}
                >
                  Start transition
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={!store.canEdit}
                  onClick={() => {
                    store.updateTransition(t.id, { status: "Completed" });
                    store.updateFlock(t.flockId, { feedStage: t.next });
                    toast.success(`${store.flockName(t.flockId)} moved to ${t.next}`);
                  }}
                >
                  Mark completed
                </Button>
              </div>
            </SectionCard>
          ))}
        </TabsContent>
      </Tabs>
    </>
  );
}
