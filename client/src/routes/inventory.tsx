import { Boxes } from "lucide-react";

import { PageHeader, SectionCard, StatCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { createFileRoute } from "@tanstack/react-router";
import { useFarmScope, useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/inventory")({
  head: () => ({
    meta: [
      { title: "Inventory — RG Farm" },
      { name: "description", content: "Track feed, vaccines, medicine and equipment stock levels with reorder alerts." },
      { property: "og:title", content: "Inventory — RG Farm" },
      { property: "og:description", content: "Track feed, vaccines, medicine and equipment stock levels with reorder alerts." },
    ],
  }),
  component: Page,
});

function Page() {
  const store = useStore();
  const scope = useFarmScope();
  return (
    <>
      <PageHeader icon={Boxes} title="Inventory" description={store.activeFarm.name} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Items tracked" value={scope.inventory.length} />
        <StatCard label="Below minimum" value={scope.inventory.filter((i) => i.quantity <= i.minimum).length} tone="warning" />
        <StatCard label="Out of stock" value={scope.inventory.filter((i) => i.quantity === 0).length} tone="danger" />
        <StatCard label="Categories" value={new Set(scope.inventory.map((i) => i.category)).size} tone="info" />
      </div>
      <SectionCard padded={false}>
        <div className="overflow-x-auto"><Table>
          <TableHeader><TableRow><TableHead>Item</TableHead><TableHead>Category</TableHead><TableHead>Quantity</TableHead><TableHead>Minimum</TableHead><TableHead>Supplier</TableHead><TableHead>Location</TableHead><TableHead>Expiry</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
          <TableBody>{scope.inventory.map((i) => (
            <TableRow key={i.id}>
              <TableCell className="font-medium">{i.name}</TableCell>
              <TableCell>{i.category}</TableCell>
              <TableCell className="tnum">{i.quantity} {i.unit}</TableCell>
              <TableCell className="tnum">{i.minimum} {i.unit}</TableCell>
              <TableCell>{i.supplier}</TableCell>
              <TableCell>{i.location}</TableCell>
              <TableCell>{i.expiry ?? "—"}</TableCell>
              <TableCell><Badge variant="outline">{i.quantity <= i.minimum ? "Reorder" : "In stock"}</Badge></TableCell>
            </TableRow>
          ))}</TableBody>
        </Table></div>
      </SectionCard>
    </>
  );
}
