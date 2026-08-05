import { createFileRoute } from "@tanstack/react-router";
import { Boxes, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { FilterBar } from "@/components/farm/FilterBar";
import { EmptyState, PageHeader, StatCard } from "@/components/farm/Primitives";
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
import { levelLabel, levelTone, num } from "@/lib/format";
import { useFarmScope, useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/houses")({
  head: () => ({
    meta: [
      { title: "Poultry Houses — RG Farm" },
      {
        name: "description",
        content: "Monitor every poultry house: capacity, bird count, temperature, humidity, ventilation, water, feed and biosecurity.",
      },
      { property: "og:title", content: "Poultry Houses — RG Farm" },
      { property: "og:description", content: "Capacity, environment and biosecurity status for each poultry house." },
    ],
  }),
  component: HousesPage,
});

function HousesPage() {
  const store = useStore();
  const scope = useFarmScope();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", capacity: "500" });

  const houses = scope.houses.filter(
    (h) => store.filters.houseId === "all" || h.id === store.filters.houseId,
  );

  const create = () => {
    if (!form.name.trim()) {
      toast.error("House name is required");
      return;
    }
    store.createHouse({
      farmId: store.activeFarmId,
      name: form.name,
      capacity: Number(form.capacity) || 0,
      birdCount: 0,
      temperature: 28,
      humidity: 60,
      ventilation: "good",
      water: "good",
      feed: "good",
      biosecurity: "good",
    });
    setOpen(false);
    setForm({ name: "", capacity: "500" });
    toast.success("Poultry house added");
  };

  return (
    <>
      <PageHeader
        icon={Boxes}
        title="Poultry Houses"
        description={store.activeFarm.name}
        actions={
          store.canEdit && (
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="size-4" /> Add house
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add poultry house</DialogTitle>
                  <DialogDescription>Added to {store.activeFarm.name} in demo state.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-3">
                  <div>
                    <Label htmlFor="h-name">House name</Label>
                    <Input
                      id="h-name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="House 3"
                    />
                  </div>
                  <div>
                    <Label htmlFor="h-cap">Capacity (birds)</Label>
                    <Input
                      id="h-cap"
                      type="number"
                      value={form.capacity}
                      onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={create}>Add house</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )
        }
      />

      <FilterBar showRange={false} />

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Houses" value={scope.houses.length} />
        <StatCard label="Total capacity" value={num(scope.houses.reduce((s, h) => s + h.capacity, 0))} />
        <StatCard
          label="Birds housed"
          value={num(scope.houses.reduce((s, h) => s + h.birdCount, 0))}
          tone="success"
        />
        <StatCard
          label="Houses needing attention"
          value={scope.houses.filter((h) => [h.feed, h.water, h.ventilation, h.biosecurity].some((v) => v !== "good")).length}
          tone="warning"
        />
      </div>

      {houses.length === 0 ? (
        <EmptyState icon={Boxes} title="No poultry houses yet" description="Add your first house to start tracking flocks." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {houses.map((house) => {
            const flock = store.flocks.find((f) => f.id === house.activeFlockId);
            const alerts = scope.alerts.filter(
              (a) => a.houseId === house.id && !["Resolved", "Dismissed"].includes(a.status),
            );
            const occupancy = house.capacity ? Math.round((house.birdCount / house.capacity) * 100) : 0;
            return (
              <article key={house.id} className="card-surface p-5">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate text-base font-bold">{house.name}</h2>
                    <p className="truncate text-xs text-muted-foreground">{store.farmName(house.farmId)}</p>
                  </div>
                  {alerts.length > 0 && (
                    <Badge variant="outline" className="border-destructive/25 bg-destructive/10 text-destructive">
                      {alerts.length} alert{alerts.length > 1 ? "s" : ""}
                    </Badge>
                  )}
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Occupancy</span>
                    <span className="num">
                      {num(house.birdCount)} / {num(house.capacity)}
                    </span>
                  </div>
                  <Progress value={occupancy} className="mt-1.5 h-2" />
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="min-w-0">
                    <dt className="text-xs text-muted-foreground">Active flock</dt>
                    <dd className="truncate font-semibold">{flock ? flock.name : "Empty"}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Temperature</dt>
                    <dd className="num font-semibold">{house.temperature}°C</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Humidity</dt>
                    <dd className="num font-semibold">{house.humidity}%</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Birds</dt>
                    <dd className="num font-semibold">{num(house.birdCount)}</dd>
                  </div>
                </dl>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(
                    [
                      ["Ventilation", house.ventilation],
                      ["Water", house.water],
                      ["Feed", house.feed],
                      ["Biosecurity", house.biosecurity],
                    ] as const
                  ).map(([label, level]) => (
                    <Badge key={label} variant="outline" className={levelTone[level]}>
                      {label}: {levelLabel[level]}
                    </Badge>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
