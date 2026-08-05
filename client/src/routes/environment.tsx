import { Thermometer } from "lucide-react";

import { PageHeader, SectionCard, StatCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { createFileRoute } from "@tanstack/react-router";
import { useFarmScope, useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/environment")({
  head: () => ({
    meta: [
      { title: "Environment — RG Farm" },
      { name: "description", content: "Temperature, humidity, ammonia and CO2 sensor readings per poultry house." },
      { property: "og:title", content: "Environment — RG Farm" },
      { property: "og:description", content: "Temperature, humidity, ammonia and CO2 sensor readings per poultry house." },
    ],
  }),
  component: Page,
});

function Page() {
  const store = useStore();
  const scope = useFarmScope();
  const readings = scope.environment;
  const outOfRange = readings.filter(
    (r) =>
      r.temperature > r.thresholds.tempMax ||
      r.temperature < r.thresholds.tempMin ||
      r.ammoniaPpm > r.thresholds.ammoniaMax ||
      r.co2Ppm > r.thresholds.co2Max,
  );

  return (
    <>
      <PageHeader icon={Thermometer} title="Environment" description={`Latest sensor readings across ${store.activeFarm.name}`} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Houses monitored" value={readings.length} />
        <StatCard label="Avg temperature" value={`${(readings.reduce((s, r) => s + r.temperature, 0) / (readings.length || 1)).toFixed(1)} °C`} tone="info" />
        <StatCard label="Avg humidity" value={`${Math.round(readings.reduce((s, r) => s + r.humidity, 0) / (readings.length || 1))}%`} />
        <StatCard label="Houses out of range" value={outOfRange.length} tone="warning" />
      </div>
      <SectionCard padded={false}>
        <div className="overflow-x-auto"><Table>
          <TableHeader><TableRow><TableHead>House</TableHead><TableHead>Temperature</TableHead><TableHead>Humidity</TableHead><TableHead>Ammonia</TableHead><TableHead>CO2</TableHead><TableHead>Ventilation</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
          <TableBody>{readings.map((r) => {
            const bad = outOfRange.includes(r);
            return (
              <TableRow key={r.id}>
                <TableCell className="font-medium">{store.houseName(r.houseId)}</TableCell>
                <TableCell className="tnum">{r.temperature} °C</TableCell>
                <TableCell className="tnum">{r.humidity}%</TableCell>
                <TableCell className="tnum">{r.ammoniaPpm} ppm</TableCell>
                <TableCell className="tnum">{r.co2Ppm} ppm</TableCell>
                <TableCell className="capitalize">{r.ventilation}</TableCell>
                <TableCell><Badge variant="outline">{bad ? "Attention" : "Normal"}</Badge></TableCell>
              </TableRow>
            );
          })}</TableBody>
        </Table></div>
      </SectionCard>
    </>
  );
}
