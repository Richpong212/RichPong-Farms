import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Building2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { EmptyState, InfoBanner, KeyValue, PageHeader, SectionCard, StatCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { levelLabel, levelTone, num, prettyDate, severityTone, stockStatus, usd } from "@/lib/format";
import { useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/farms/$farmId")({
  head: () => ({
    meta: [
      { title: "Farm details — RG Farm" },
      {
        name: "description",
        content: "Farm overview with poultry houses, flocks, staff, environment, inventory, finance and alerts.",
      },
      { property: "og:title", content: "Farm details — RG Farm" },
      { property: "og:description", content: "Poultry houses, flocks, staff, environment, inventory and finance for one farm." },
    ],
  }),
  component: FarmDetails,
});

function FarmDetails() {
  const { farmId } = useParams({ from: "/farms/$farmId" });
  const store = useStore();
  const farm = store.farms.find((f) => f.id === farmId);
  const [notes, setNotes] = useState(farm?.notes ?? "");
  const [name, setName] = useState(farm?.name ?? "");
  const [location, setLocation] = useState(farm?.location ?? "");

  if (!farm) {
    return (
      <EmptyState
        icon={Building2}
        title="Farm not found"
        description="This farm may have been removed from the demo data."
        action={
          <Button asChild>
            <Link to="/farms">Back to farms</Link>
          </Button>
        }
      />
    );
  }

  const houses = store.houses.filter((h) => h.farmId === farm.id);
  const flocks = store.flocks.filter((f) => f.farmId === farm.id);
  const staff = store.staff.filter((s) => s.farmId === farm.id);
  const environment = store.environment.filter((e) => e.farmId === farm.id);
  const inventory = store.inventory.filter((i) => i.farmId === farm.id);
  const finance = store.finance.filter((f) => f.farmId === farm.id);
  const alerts = store.alerts.filter((a) => a.farmId === farm.id);
  const expenses = finance.filter((f) => f.kind === "expense").reduce((s, f) => s + f.amount, 0);
  const revenue = finance.filter((f) => f.kind === "revenue").reduce((s, f) => s + f.amount, 0);

  return (
    <>
      <Button variant="ghost" size="sm" className="mb-3" asChild>
        <Link to="/farms">
          <ArrowLeft className="size-4" /> All farms
        </Link>
      </Button>

      <PageHeader
        icon={Building2}
        title={farm.name}
        description={`${farm.location} · Owner ${farm.owner}`}
        actions={
          <Button
            variant="outline"
            onClick={() => {
              store.setActiveFarmId(farm.id);
              toast.success(`${farm.name} is now the active farm`);
            }}
          >
            Set as active farm
          </Button>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
        <StatCard label="Poultry houses" value={houses.length} />
        <StatCard label="Active flocks" value={flocks.filter((f) => f.status !== "Retired").length} />
        <StatCard label="Total birds" value={num(flocks.reduce((s, f) => s + f.birdsAlive, 0))} tone="success" />
        <StatCard label="Staff" value={staff.length} />
        <StatCard
          label="Active alerts"
          value={alerts.filter((a) => !["Resolved", "Dismissed"].includes(a.status)).length}
          tone="danger"
        />
      </div>

      <Tabs defaultValue="overview">
        <div className="-mx-1 overflow-x-auto pb-2">
          <TabsList className="w-max">
            {["overview", "houses", "flocks", "staff", "environment", "inventory", "finance", "alerts", "settings"].map(
              (tab) => (
                <TabsTrigger key={tab} value={tab} className="capitalize">
                  {tab}
                </TabsTrigger>
              ),
            )}
          </TabsList>
        </div>

        <TabsContent value="overview" className="mt-4 space-y-4">
          <SectionCard title="Farm profile">
            <KeyValue
              items={[
                { label: "Farm name", value: farm.name },
                { label: "Location", value: farm.location },
                { label: "Owner", value: farm.owner },
                { label: "Farm type", value: farm.type },
                { label: "Status", value: farm.status },
                { label: "Registered", value: prettyDate(farm.createdAt) },
              ]}
            />
          </SectionCard>
          <div className="grid gap-4 lg:grid-cols-2">
            <SectionCard title="Production summary">
              <KeyValue
                items={[
                  { label: "Birds alive", value: num(flocks.reduce((s, f) => s + f.birdsAlive, 0)) },
                  { label: "Initial population", value: num(flocks.reduce((s, f) => s + f.initialBirds, 0)) },
                  { label: "Total mortality", value: num(flocks.reduce((s, f) => s + f.mortality, 0)) },
                ]}
              />
            </SectionCard>
            <SectionCard title="Money this period">
              <KeyValue
                items={[
                  { label: "Expenses", value: usd(expenses) },
                  { label: "Revenue", value: usd(revenue) },
                  { label: "Estimated profit", value: usd(revenue - expenses) },
                ]}
              />
            </SectionCard>
          </div>
        </TabsContent>

        <TabsContent value="houses" className="mt-4">
          <SectionCard padded={false}>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>House</TableHead>
                    <TableHead>Capacity</TableHead>
                    <TableHead>Birds</TableHead>
                    <TableHead>Temp</TableHead>
                    <TableHead>Humidity</TableHead>
                    <TableHead>Biosecurity</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {houses.map((h) => (
                    <TableRow key={h.id}>
                      <TableCell className="font-medium">{h.name}</TableCell>
                      <TableCell className="num">{num(h.capacity)}</TableCell>
                      <TableCell className="num">{num(h.birdCount)}</TableCell>
                      <TableCell className="num">{h.temperature}°C</TableCell>
                      <TableCell className="num">{h.humidity}%</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={levelTone[h.biosecurity]}>
                          {levelLabel[h.biosecurity]}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="flocks" className="mt-4">
          <div className="grid gap-3 md:grid-cols-2">
            {flocks.map((f) => (
              <div key={f.id} className="card-surface p-4">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                  <p className="truncate text-sm font-bold">{f.name}</p>
                  <Badge variant="outline">{f.status}</Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {f.breed} · {store.houseName(f.houseId)} · {f.ageWeeks} weeks
                </p>
                <p className="num mt-2 text-sm">
                  {num(f.birdsAlive)} / {num(f.initialBirds)} birds alive
                </p>
                <Button size="sm" variant="outline" className="mt-3" asChild>
                  <Link to="/flocks/$flockId" params={{ flockId: f.id }}>
                    Open flock
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="staff" className="mt-4">
          <SectionCard padded={false}>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Shift</TableHead>
                    <TableHead>Attendance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {staff.map((s) => (
                    <TableRow key={s.id}>
                      <TableCell className="font-medium">{s.name}</TableCell>
                      <TableCell>{s.role}</TableCell>
                      <TableCell>{s.shift}</TableCell>
                      <TableCell>{s.attendance}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="environment" className="mt-4">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {environment.map((e) => (
              <div key={e.id} className="card-surface p-4">
                <p className="text-sm font-bold">{store.houseName(e.houseId)}</p>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <dt className="text-xs text-muted-foreground">Temperature</dt>
                    <dd className="num font-semibold">{e.temperature}°C</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Humidity</dt>
                    <dd className="num font-semibold">{e.humidity}%</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Ammonia</dt>
                    <dd className="num font-semibold">{e.ammoniaPpm} ppm</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">CO₂</dt>
                    <dd className="num font-semibold">{num(e.co2Ppm)} ppm</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="inventory" className="mt-4">
          <SectionCard padded={false}>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inventory.map((i) => {
                    const level = stockStatus(i.quantity, i.minimum);
                    return (
                      <TableRow key={i.id}>
                        <TableCell className="font-medium">{i.name}</TableCell>
                        <TableCell>{i.category}</TableCell>
                        <TableCell className="num">
                          {num(i.quantity)} {i.unit}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={levelTone[level]}>
                            {levelLabel[level]}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="finance" className="mt-4">
          <SectionCard padded={false}>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {finance.map((f) => (
                    <TableRow key={f.id}>
                      <TableCell>{prettyDate(f.date)}</TableCell>
                      <TableCell className="font-medium">{f.category}</TableCell>
                      <TableCell className="capitalize">{f.kind}</TableCell>
                      <TableCell className="num text-right">{usd(f.amount)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="alerts" className="mt-4 space-y-3">
          {alerts.length === 0 ? (
            <EmptyState title="No alerts for this farm" description="Alerts appear here when a rule is triggered." />
          ) : (
            alerts.map((a) => (
              <div key={a.id} className="card-surface grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 p-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{a.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {a.category} · {a.createdAt} · {a.status}
                  </p>
                </div>
                <Badge variant="outline" className={severityTone[a.severity]}>
                  {a.severity}
                </Badge>
              </div>
            ))
          )}
        </TabsContent>

        <TabsContent value="settings" className="mt-4 space-y-4">
          <InfoBanner>Changes are stored in local demo state and reset on reload.</InfoBanner>
          <SectionCard title="Edit farm">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <Label htmlFor="edit-name">Farm name</Label>
                <Input id="edit-name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="edit-loc">Location</Label>
                <Input id="edit-loc" value={location} onChange={(e) => setLocation(e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="edit-notes">Notes</Label>
                <Textarea id="edit-notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} />
              </div>
            </div>
            <Button
              className="mt-4"
              disabled={!store.canEdit}
              onClick={() => {
                store.updateFarm(farm.id, { name, location, notes });
                toast.success("Farm details updated");
              }}
            >
              Save changes
            </Button>
          </SectionCard>
        </TabsContent>
      </Tabs>
    </>
  );
}
