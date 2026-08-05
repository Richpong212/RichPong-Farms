import { FileText } from "lucide-react";

import { PageHeader, SectionCard, StatCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { createFileRoute } from "@tanstack/react-router";
import { useFarmScope, useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports — RG Farm" },
      { name: "description", content: "Production, health and financial report summaries for the selected farm." },
      { property: "og:title", content: "Reports — RG Farm" },
      { property: "og:description", content: "Production, health and financial report summaries for the selected farm." },
    ],
  }),
  component: Page,
});

function Page() {
  const store = useStore();
  const scope = useFarmScope();
  return (
    <>
      <PageHeader icon={FileText} title="Reports" description="Summaries generated from current mock data" />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Flocks covered" value={scope.flocks.length} />
        <StatCard label="Houses covered" value={scope.houses.length} tone="info" />
        <StatCard label="Health records" value={scope.healthObservations.length} />
        <StatCard label="Finance entries" value={scope.finance.length} tone="success" />
      </div>
      <SectionCard title="Flock performance summary" padded={false}>
        <div className="overflow-x-auto"><Table>
          <TableHeader><TableRow><TableHead>Flock</TableHead><TableHead>Status</TableHead><TableHead>Birds alive</TableHead><TableHead>Mortality</TableHead><TableHead>House</TableHead></TableRow></TableHeader>
          <TableBody>{scope.flocks.map((f) => (
            <TableRow key={f.id}>
              <TableCell className="font-medium">{f.name}</TableCell>
              <TableCell><Badge variant="outline">{f.status}</Badge></TableCell>
              <TableCell className="tnum">{f.birdsAlive.toLocaleString()}</TableCell>
              <TableCell className="tnum">{f.mortality.toLocaleString()}</TableCell>
              <TableCell>{store.houseName(f.houseId)}</TableCell>
            </TableRow>
          ))}</TableBody>
        </Table></div>
      </SectionCard>
    </>
  );
}
