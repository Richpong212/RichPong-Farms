import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, MapPin, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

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
import { num } from "@/lib/format";
import { useStore } from "@/lib/mock/store";
import type { FarmStatus } from "@/lib/mock/types";

export const Route = createFileRoute("/farms/")({
  head: () => ({
    meta: [
      { title: "Farms — RG Farm" },
      {
        name: "description",
        content: "Register and manage every poultry farm in your RG Farm account, with houses, flocks and alerts at a glance.",
      },
      { property: "og:title", content: "Farms — RG Farm" },
      { property: "og:description", content: "Register and manage all of your poultry farms in one account." },
    ],
  }),
  component: FarmsPage,
});

function FarmsPage() {
  const store = useStore();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    location: "",
    owner: store.user.name,
    type: "Layers",
    status: "Setup" as FarmStatus,
  });

  const farms = store.farms.filter((f) =>
    `${f.name} ${f.location} ${f.type}`.toLowerCase().includes(search.toLowerCase()),
  );

  const submit = () => {
    if (!form.name.trim() || !form.location.trim()) {
      toast.error("Farm name and location are required");
      return;
    }
    const created = store.createFarm(form);
    store.setActiveFarmId(created.id);
    setOpen(false);
    setForm({ name: "", location: "", owner: store.user.name, type: "Layers", status: "Setup" });
    toast.success(`${created.name} created and set as active farm`);
  };

  return (
    <>
      <PageHeader
        icon={Building2}
        title="Farms"
        description="Every farm in your account keeps its own houses, flocks, staff and alerts."
        actions={
          store.canEdit && (
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="size-4" /> New farm
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Register a farm</DialogTitle>
                  <DialogDescription>Saved to local demo state only.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-3">
                  <div>
                    <Label htmlFor="farm-name">Farm name</Label>
                    <Input
                      id="farm-name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="RG Farm – Sunyani"
                    />
                  </div>
                  <div>
                    <Label htmlFor="farm-loc">Location</Label>
                    <Input
                      id="farm-loc"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="Sunyani, Bono Region"
                    />
                  </div>
                  <div>
                    <Label htmlFor="farm-owner">Farm owner</Label>
                    <Input
                      id="farm-owner"
                      value={form.owner}
                      onChange={(e) => setForm({ ...form, owner: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <Label>Farm type</Label>
                      <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {["Layers", "Broilers", "Breeders", "Layers & Pullets", "Mixed"].map((t) => (
                            <SelectItem key={t} value={t}>
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Status</Label>
                      <Select
                        value={form.status}
                        onValueChange={(v) => setForm({ ...form, status: v as FarmStatus })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {["Active", "Setup", "Paused"].map((t) => (
                            <SelectItem key={t} value={t}>
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={submit}>Create farm</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Farms" value={store.farms.length} />
        <StatCard label="Poultry houses" value={store.houses.length} />
        <StatCard label="Active flocks" value={store.flocks.filter((f) => f.status !== "Retired").length} />
        <StatCard
          label="Birds under management"
          value={num(store.flocks.reduce((s, f) => s + f.birdsAlive, 0))}
          tone="success"
        />
      </div>

      <Input
        placeholder="Search farms by name, location or type"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 max-w-md"
      />

      {farms.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No farms match your search"
          description="Try a different name or clear the search field."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {farms.map((farm) => {
            const houses = store.houses.filter((h) => h.farmId === farm.id);
            const flocks = store.flocks.filter((f) => f.farmId === farm.id && f.status !== "Retired");
            const alerts = store.alerts.filter(
              (a) => a.farmId === farm.id && !["Resolved", "Dismissed"].includes(a.status),
            );
            return (
              <article key={farm.id} className="card-surface flex flex-col p-5">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate text-base font-bold">{farm.name}</h2>
                    <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-muted-foreground">
                      <MapPin className="size-3 shrink-0" /> {farm.location}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      farm.status === "Active"
                        ? "border-success/30 bg-success/12 text-success"
                        : "border-border bg-muted text-muted-foreground"
                    }
                  >
                    {farm.status}
                  </Badge>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-xs text-muted-foreground">Owner</dt>
                    <dd className="truncate font-semibold">{farm.owner}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Farm type</dt>
                    <dd className="truncate font-semibold">{farm.type}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Poultry houses</dt>
                    <dd className="num font-semibold">{houses.length}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Active flocks</dt>
                    <dd className="num font-semibold">{flocks.length}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Total birds</dt>
                    <dd className="num font-semibold">{num(flocks.reduce((s, f) => s + f.birdsAlive, 0))}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Active alerts</dt>
                    <dd className="num font-semibold">{alerts.length}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap gap-2">
                  <Button size="sm" asChild>
                    <Link to="/farms/$farmId" params={{ farmId: farm.id }}>
                      Open farm
                    </Link>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      store.setActiveFarmId(farm.id);
                      toast.success(`Switched to ${farm.name}`);
                    }}
                  >
                    Set active
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
