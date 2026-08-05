import { createFileRoute, Link } from "@tanstack/react-router";
import { Bird, Plus } from "lucide-react";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { num, prettyDate } from "@/lib/format";
import { useFarmScope, useStore } from "@/lib/mock/store";
import type { FeedStage, FlockPurpose } from "@/lib/mock/types";

export const Route = createFileRoute("/flocks/")({
  head: () => ({
    meta: [
      { title: "Flocks — RG Farm" },
      {
        name: "description",
        content: "Track every flock from chick arrival to retirement: breed, age, mortality, feed stage and expected laying date.",
      },
      { property: "og:title", content: "Flocks — RG Farm" },
      { property: "og:description", content: "Flock records from chick arrival through growing, laying and retirement." },
    ],
  }),
  component: FlocksPage,
});

const purposes: FlockPurpose[] = ["Layers", "Broilers", "Breeders", "Pullets", "Cockerels"];
const stages: FeedStage[] = ["Starter feed", "Grower feed", "Layer feed", "Finisher feed"];

function FlocksPage() {
  const store = useStore();
  const scope = useFarmScope();
  const [open, setOpen] = useState(false);
  const [sortKey, setSortKey] = useState<"name" | "age" | "birds">("name");
  const [form, setForm] = useState({
    name: "",
    breed: "ISA Brown",
    houseId: scope.houses[0]?.id ?? "",
    initialBirds: "300",
    purpose: "Layers" as FlockPurpose,
    arrivalDate: "2026-07-25",
  });

  const flocks = [...scope.flocks].sort((a, b) => {
    if (sortKey === "age") return b.ageWeeks - a.ageWeeks;
    if (sortKey === "birds") return b.birdsAlive - a.birdsAlive;
    return a.name.localeCompare(b.name);
  });

  const create = () => {
    if (!form.name.trim() || !form.houseId) {
      toast.error("Flock name and poultry house are required");
      return;
    }
    store.createFlock({
      farmId: store.activeFarmId,
      houseId: form.houseId,
      name: form.name,
      breed: form.breed,
      arrivalDate: form.arrivalDate,
      ageWeeks: 0,
      initialBirds: Number(form.initialBirds) || 0,
      birdsAlive: Number(form.initialBirds) || 0,
      mortality: 0,
      feedStage: "Starter feed",
      expectedLayingDate: "—",
      purpose: form.purpose,
      status: "Brooding",
    });
    setOpen(false);
    toast.success(`${form.name} registered`);
  };

  return (
    <>
      <PageHeader
        icon={Bird}
        title="Flocks"
        description={`${store.activeFarm.name} · ${scope.flocks.length} flock records`}
        actions={
          store.canEdit && (
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="size-4" /> New flock
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Register flock arrival</DialogTitle>
                  <DialogDescription>Day-old chicks or transferred birds.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Label htmlFor="f-name">Flock name</Label>
                    <Input
                      id="f-name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Layer Batch 002"
                    />
                  </div>
                  <div>
                    <Label htmlFor="f-breed">Breed</Label>
                    <Input
                      id="f-breed"
                      value={form.breed}
                      onChange={(e) => setForm({ ...form, breed: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Poultry house</Label>
                    <Select value={form.houseId} onValueChange={(v) => setForm({ ...form, houseId: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select house" />
                      </SelectTrigger>
                      <SelectContent>
                        {scope.houses.map((h) => (
                          <SelectItem key={h.id} value={h.id}>
                            {h.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="f-birds">Initial birds</Label>
                    <Input
                      id="f-birds"
                      type="number"
                      value={form.initialBirds}
                      onChange={(e) => setForm({ ...form, initialBirds: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Purpose</Label>
                    <Select
                      value={form.purpose}
                      onValueChange={(v) => setForm({ ...form, purpose: v as FlockPurpose })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {purposes.map((p) => (
                          <SelectItem key={p} value={p}>
                            {p}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="f-date">Arrival date</Label>
                    <Input
                      id="f-date"
                      type="date"
                      value={form.arrivalDate}
                      onChange={(e) => setForm({ ...form, arrivalDate: e.target.value })}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={create}>Register flock</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )
        }
      />

      <FilterBar showRange={false} />

      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Flocks" value={scope.flocks.length} />
        <StatCard label="Birds alive" value={num(scope.flocks.reduce((s, f) => s + f.birdsAlive, 0))} tone="success" />
        <StatCard label="Total mortality" value={num(scope.flocks.reduce((s, f) => s + f.mortality, 0))} tone="warning" />
        <StatCard label="Laying flocks" value={scope.flocks.filter((f) => f.status === "Laying").length} />
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-xs text-muted-foreground">Sort by</span>
        <Select value={sortKey} onValueChange={(v) => setSortKey(v as typeof sortKey)}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Flock name</SelectItem>
            <SelectItem value="age">Age</SelectItem>
            <SelectItem value="birds">Birds alive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {flocks.length === 0 ? (
        <EmptyState icon={Bird} title="No flocks yet" description="Register a flock when your chicks arrive." />
      ) : (
        <>
          {/* Desktop table */}
          <div className="card-surface hidden overflow-x-auto lg:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Flock</TableHead>
                  <TableHead>House</TableHead>
                  <TableHead>Breed</TableHead>
                  <TableHead>Arrival</TableHead>
                  <TableHead>Age</TableHead>
                  <TableHead>Birds</TableHead>
                  <TableHead>Mortality</TableHead>
                  <TableHead>Feed stage</TableHead>
                  <TableHead>Purpose</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {flocks.map((f) => (
                  <TableRow key={f.id}>
                    <TableCell className="font-semibold">{f.name}</TableCell>
                    <TableCell>{store.houseName(f.houseId)}</TableCell>
                    <TableCell>{f.breed}</TableCell>
                    <TableCell>{prettyDate(f.arrivalDate)}</TableCell>
                    <TableCell className="num">{f.ageWeeks}w</TableCell>
                    <TableCell className="num">
                      {num(f.birdsAlive)} / {num(f.initialBirds)}
                    </TableCell>
                    <TableCell className="num">{f.mortality}</TableCell>
                    <TableCell>{f.feedStage}</TableCell>
                    <TableCell>{f.purpose}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{f.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="ghost" asChild>
                        <Link to="/flocks/$flockId" params={{ flockId: f.id }}>
                          Open
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile cards */}
          <div className="grid gap-3 lg:hidden">
            {flocks.map((f) => (
              <article key={f.id} className="card-surface p-4">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-bold">{f.name}</h2>
                    <p className="truncate text-xs text-muted-foreground">
                      {f.breed} · {store.houseName(f.houseId)}
                    </p>
                  </div>
                  <Badge variant="outline">{f.status}</Badge>
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <dt className="text-xs text-muted-foreground">Age</dt>
                    <dd className="num font-semibold">{f.ageWeeks} weeks</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Birds alive</dt>
                    <dd className="num font-semibold">{num(f.birdsAlive)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Mortality</dt>
                    <dd className="num font-semibold">{f.mortality}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Feed</dt>
                    <dd className="truncate font-semibold">{f.feedStage}</dd>
                  </div>
                </dl>
                <Button size="sm" variant="outline" className="mt-3 w-full" asChild>
                  <Link to="/flocks/$flockId" params={{ flockId: f.id }}>
                    Open flock
                  </Link>
                </Button>
              </article>
            ))}
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            Showing {flocks.length} of {scope.allFlocks.length} flocks · feed stages: {stages.join(", ")}
          </p>
        </>
      )}
    </>
  );
}
