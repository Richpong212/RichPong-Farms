import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  Bell,
  Bird,
  Boxes,
  Building2,
  Droplets,
  Egg,
  Gauge,
  HeartPulse,
  LayoutDashboard,
  ListChecks,
  Skull,
  Thermometer,
  TrendingUp,
  Wallet,
  Wheat,
} from "lucide-react";

import { AreaTrend, BarTrend, LineTrend } from "@/components/farm/Charts";
import { FilterBar } from "@/components/farm/FilterBar";
import { PageHeader, SectionCard, StatCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { num, prettyDate, severityTone, taskStatusTone, usd } from "@/lib/format";
import { useFarmScope, useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Farm Dashboard — RG Farm" },
      {
        name: "description",
        content:
          "Live snapshot of your poultry farm: birds alive, mortality, feed and water use, eggs collected, environment, alerts and finance.",
      },
      { property: "og:title", content: "Farm Dashboard — RG Farm" },
      {
        property: "og:description",
        content: "Live poultry farm KPIs: flocks, feed, water, eggs, environment, alerts and finance.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const store = useStore();
  const scope = useFarmScope();

  const flocks = scope.flocks.filter((f) => f.status !== "Retired");
  const birdsAlive = flocks.reduce((sum, f) => sum + f.birdsAlive, 0);
  const initialBirds = flocks.reduce((sum, f) => sum + f.initialBirds, 0);
  const totalMortality = flocks.reduce((sum, f) => sum + f.mortality, 0);
  const feedStock = scope.feedItems.reduce((s, f) => s + f.bags, 0);
  const feedToday = scope.feedItems.reduce((s, f) => s + f.dailyConsumptionKg, 0);
  const waterToday = scope.waterRecords.reduce((s, w) => s + w.consumedTodayL, 0);
  const eggsToday = flocks.some((f) => f.status === "Laying")
    ? scope.eggRecords.filter((e) => flocks.some((f) => f.id === e.flockId)).slice(-1)[0]?.total ?? 0
    : 0;
  const env = scope.environment[0];
  const activeAlerts = scope.alerts.filter((a) => !["Resolved", "Dismissed"].includes(a.status));
  const tasksDue = scope.tasks.filter((t) => t.status !== "Completed" && t.status !== "Cancelled");
  const expenses = scope.finance.filter((f) => f.kind === "expense").reduce((s, f) => s + f.amount, 0);
  const revenue = scope.finance.filter((f) => f.kind === "revenue").reduce((s, f) => s + f.amount, 0);

  const primaryFlock = flocks[0];

  return (
    <>
      <PageHeader
        icon={LayoutDashboard}
        title="Farm Dashboard"
        description={`${store.activeFarm.name} · ${store.activeFarm.location}`}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link to="/reports">View reports</Link>
            </Button>
            <Button asChild>
              <Link to="/alerts">
                <Bell className="size-4" /> Alert centre
              </Link>
            </Button>
          </>
        }
      />

      <FilterBar />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        <StatCard label="Total farms" value={store.farms.length} icon={Building2} hint="Farms you manage" />
        <StatCard label="Poultry houses" value={scope.houses.length} icon={Boxes} />
        <StatCard label="Active flocks" value={flocks.length} icon={Bird} />
        <StatCard label="Birds alive" value={num(birdsAlive)} icon={Bird} tone="success" />
        <StatCard label="Initial population" value={num(initialBirds)} />
        <StatCard label="Mortality today" value={0} tone="success" icon={Skull} hint="No losses recorded" />
        <StatCard label="Total mortality" value={totalMortality} tone="warning" icon={Skull} />
        <StatCard label="Feed consumed today" value={`${num(feedToday, 1)} kg`} icon={Wheat} />
        <StatCard
          label="Feed stock"
          value={`${feedStock} bags`}
          icon={Wheat}
          tone={feedStock < 25 ? "warning" : "default"}
        />
        <StatCard label="Water today" value={`${num(waterToday)} L`} icon={Droplets} />
        <StatCard
          label="Eggs collected today"
          value={num(eggsToday)}
          icon={Egg}
          hint={eggsToday === 0 ? "Flock still growing" : "Across laying flocks"}
        />
        <StatCard label="Temperature" value={`${env?.temperature ?? "—"}°C`} icon={Thermometer} tone="warning" />
        <StatCard label="Humidity" value={`${env?.humidity ?? "—"}%`} icon={Gauge} />
        <StatCard label="Active alerts" value={activeAlerts.length} tone="danger" icon={AlertTriangle} />
        <StatCard label="Tasks due today" value={tasksDue.length} icon={ListChecks} tone="info" />
        <StatCard label="Expenses this month" value={usd(expenses)} icon={Wallet} />
        <StatCard label="Revenue this month" value={usd(revenue)} icon={TrendingUp} tone="success" />
        <StatCard
          label="Estimated profit"
          value={usd(revenue - expenses)}
          icon={TrendingUp}
          tone={revenue - expenses >= 0 ? "success" : "danger"}
        />
      </div>

      {primaryFlock && (
        <SectionCard
          className="mt-6"
          title="Active flock snapshot"
          description={`${primaryFlock.name} · ${primaryFlock.breed} · ${store.houseName(primaryFlock.houseId)}`}
          actions={
            <Button size="sm" variant="outline" asChild>
              <Link to="/flocks/$flockId" params={{ flockId: primaryFlock.id }}>
                Open flock
              </Link>
            </Button>
          }
        >
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "Age", value: `${primaryFlock.ageWeeks} weeks` },
              { label: "Initial birds", value: num(primaryFlock.initialBirds) },
              { label: "Birds alive", value: num(primaryFlock.birdsAlive) },
              { label: "Mortality", value: `${primaryFlock.mortality} birds` },
              { label: "Current feed", value: primaryFlock.feedStage },
              { label: "Expected laying", value: prettyDate(primaryFlock.expectedLayingDate) },
            ].map((item) => (
              <div key={item.label} className="min-w-0">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{item.label}</p>
                <p className="num mt-0.5 truncate text-sm font-bold">{item.value}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <SectionCard title="Feed consumption" description="Kilograms per day vs 7-day average">
          <AreaTrend
            data={store.series.feed}
            series={[
              { key: "kg", name: "Consumed (kg)" },
              { key: "average", name: "Average", dashed: true },
            ]}
          />
        </SectionCard>
        <SectionCard title="Water consumption" description="Litres per day vs average">
          <AreaTrend
            data={store.series.water}
            series={[
              { key: "litres", name: "Litres" },
              { key: "average", name: "Average", dashed: true },
            ]}
          />
        </SectionCard>
        <SectionCard title="Mortality" description="Birds lost per day">
          <BarTrend data={store.series.mortality} series={[{ key: "birds", name: "Birds" }]} />
        </SectionCard>
        <SectionCard title="Temperature" description="Against the 28–31°C brooding band">
          <LineTrend
            data={store.series.temperature}
            series={[
              { key: "celsius", name: "°C" },
              { key: "min", name: "Min", dashed: true },
              { key: "max", name: "Max", dashed: true },
            ]}
          />
        </SectionCard>
        <SectionCard title="Humidity" description="Target 50–70%">
          <LineTrend
            data={store.series.humidity}
            series={[
              { key: "percent", name: "%" },
              { key: "min", name: "Min", dashed: true },
              { key: "max", name: "Max", dashed: true },
            ]}
          />
        </SectionCard>
        <SectionCard title="Egg production" description="Historical laying flock (Layer Batch 009)">
          <BarTrend
            data={store.series.eggs}
            series={[
              { key: "eggs", name: "Eggs" },
              { key: "target", name: "Target" },
            ]}
          />
        </SectionCard>
        <SectionCard title="Farm expenses" description="Monthly spend">
          <BarTrend data={store.series.expenses} series={[{ key: "amount", name: "Expenses ($)" }]} />
        </SectionCard>
        <SectionCard title="Revenue" description="Monthly income">
          <AreaTrend data={store.series.revenue} series={[{ key: "amount", name: "Revenue ($)" }]} />
        </SectionCard>
        <SectionCard title="Alert trends" description="Created vs resolved" className="lg:col-span-2">
          <LineTrend
            data={store.series.alerts}
            series={[
              { key: "created", name: "Created" },
              { key: "resolved", name: "Resolved" },
            ]}
          />
        </SectionCard>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <SectionCard
          title="Latest alerts"
          actions={
            <Button size="sm" variant="ghost" asChild>
              <Link to="/alerts">See all</Link>
            </Button>
          }
        >
          <ul className="space-y-3">
            {activeAlerts.slice(0, 5).map((alert) => (
              <li key={alert.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{alert.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {alert.category} · {alert.createdAt}
                  </p>
                </div>
                <Badge variant="outline" className={severityTone[alert.severity]}>
                  {alert.severity}
                </Badge>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard
          title="Today's tasks"
          actions={
            <Button size="sm" variant="ghost" asChild>
              <Link to="/tasks">See all</Link>
            </Button>
          }
        >
          <ul className="space-y-3">
            {scope.tasks.slice(0, 6).map((task) => (
              <li key={task.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{task.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {task.dueTime} · {store.staffName(task.assignedTo)}
                  </p>
                </div>
                <Badge variant="outline" className={taskStatusTone[task.status]}>
                  {task.status}
                </Badge>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Health watch" description="Recent observations" className="lg:col-span-2">
          <ul className="grid gap-3 md:grid-cols-2">
            {scope.healthObservations.slice(0, 4).map((obs) => (
              <li key={obs.id} className="flex min-w-0 items-start gap-3 rounded-lg border border-border p-3">
                <HeartPulse className="mt-0.5 size-4 shrink-0 text-destructive" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{obs.signs.join(", ")}</p>
                  <p className="text-xs text-muted-foreground">
                    {store.houseName(obs.houseId)} · {obs.affectedBirds} birds · {prettyDate(obs.date)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>
    </>
  );
}
