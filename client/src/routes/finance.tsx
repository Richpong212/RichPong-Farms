import { Wallet } from "lucide-react";

import { PageHeader, SectionCard, StatCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { createFileRoute } from "@tanstack/react-router";
import { useFarmScope, useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/finance")({
  head: () => ({
    meta: [
      { title: "Finance — RG Farm" },
      { name: "description", content: "Revenue, expenses and profit tracking for your poultry farm operations." },
      { property: "og:title", content: "Finance — RG Farm" },
      { property: "og:description", content: "Revenue, expenses and profit tracking for your poultry farm operations." },
    ],
  }),
  component: Page,
});

function Page() {
  const store = useStore();
  const scope = useFarmScope();
  const income = scope.finance.filter((f) => f.kind === "revenue").reduce((s, f) => s + f.amount, 0);
  const expense = scope.finance.filter((f) => f.kind === "expense").reduce((s, f) => s + f.amount, 0);
  return (
    <>
      <PageHeader icon={Wallet} title="Finance" description={store.activeFarm.name} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Total revenue" value={`$${income.toLocaleString()}`} tone="success" />
        <StatCard label="Total expenses" value={`$${expense.toLocaleString()}`} tone="danger" />
        <StatCard label="Net profit" value={`$${(income - expense).toLocaleString()}`} tone={income - expense >= 0 ? "success" : "danger"} />
        <StatCard label="Entries recorded" value={scope.finance.length} tone="info" />
      </div>
      <SectionCard padded={false}>
        <div className="overflow-x-auto"><Table>
          <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Type</TableHead><TableHead>Category</TableHead><TableHead>Party</TableHead><TableHead>Reference</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader>
          <TableBody>{scope.finance.map((f) => (
            <TableRow key={f.id}>
              <TableCell>{f.date}</TableCell>
              <TableCell><Badge variant="outline">{f.kind === "revenue" ? "Revenue" : "Expense"}</Badge></TableCell>
              <TableCell>{f.category}</TableCell>
              <TableCell>{f.party}</TableCell>
              <TableCell>{f.reference}</TableCell>
              <TableCell><Badge variant="outline">{f.status}</Badge></TableCell>
              <TableCell className="tnum text-right">${f.amount.toLocaleString()}</TableCell>
            </TableRow>
          ))}</TableBody>
        </Table></div>
      </SectionCard>
    </>
  );
}
