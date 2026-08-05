import { Users } from "lucide-react";

import { PageHeader, SectionCard, StatCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { createFileRoute } from "@tanstack/react-router";
import { useFarmScope, useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/staff")({
  head: () => ({
    meta: [
      { title: "Staff — RG Farm" },
      { name: "description", content: "Staff directory with roles, shifts, assigned houses and contact details." },
      { property: "og:title", content: "Staff — RG Farm" },
      { property: "og:description", content: "Staff directory with roles, shifts, assigned houses and contact details." },
    ],
  }),
  component: Page,
});

function Page() {
  const store = useStore();
  const scope = useFarmScope();
  return (
    <>
      <PageHeader icon={Users} title="Staff" description={store.activeFarm.name} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Team members" value={scope.staff.length} />
        <StatCard label="Managers" value={scope.staff.filter((s) => s.role === "Farm Manager" || s.role === "Supervisor").length} tone="info" />
        <StatCard label="Workers" value={scope.staff.filter((s) => s.role === "Farm Worker").length} />
        <StatCard label="Active" value={scope.staff.filter((s) => s.status === "Active").length} tone="success" />
      </div>
      <SectionCard padded={false}>
        <div className="overflow-x-auto"><Table>
          <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Role</TableHead><TableHead>Phone</TableHead><TableHead>House</TableHead><TableHead>Shift</TableHead><TableHead>Attendance</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
          <TableBody>{scope.staff.map((s) => (
            <TableRow key={s.id}>
              <TableCell className="font-medium">{s.name}</TableCell>
              <TableCell>{s.role}</TableCell>
              <TableCell>{s.phone}</TableCell>
              <TableCell>{s.houseId ? store.houseName(s.houseId) : "All houses"}</TableCell>
              <TableCell>{s.shift}</TableCell>
              <TableCell>{s.attendance}</TableCell>
              <TableCell><Badge variant="outline">{s.status}</Badge></TableCell>
            </TableRow>
          ))}</TableBody>
        </Table></div>
      </SectionCard>
    </>
  );
}
