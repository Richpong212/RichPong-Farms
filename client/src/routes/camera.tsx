import { Camera } from "lucide-react";
import { toast } from "sonner";

import { PageHeader, SectionCard, StatCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { createFileRoute } from "@tanstack/react-router";
import { useFarmScope, useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/camera")({
  head: () => ({
    meta: [
      { title: "AI Camera — RG Farm" },
      { name: "description", content: "AI camera monitoring status and recent bird behaviour detections per zone." },
      { property: "og:title", content: "AI Camera — RG Farm" },
      { property: "og:description", content: "AI camera monitoring status and recent bird behaviour detections per zone." },
    ],
  }),
  component: Page,
});

function Page() {
  const store = useStore();
  const scope = useFarmScope();
  const zoneName = (id: string) => scope.cameraZones.find((z) => z.id === id)?.name ?? "Unknown zone";
  const open = scope.detections.filter((d) => !d.handled);

  return (
    <>
      <PageHeader icon={Camera} title="AI Camera Monitoring" description="Demo detections generated from mock data" />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Cameras online" value={scope.cameraZones.filter((c) => c.online).length} tone="success" />
        <StatCard label="Cameras offline" value={scope.cameraZones.filter((c) => !c.online).length} tone="danger" />
        <StatCard label="Detections today" value={scope.detections.length} tone="info" />
        <StatCard label="Needs review" value={open.length} tone="warning" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <SectionCard title="Camera zones" padded={false}>
          <div className="overflow-x-auto"><Table>
            <TableHeader><TableRow><TableHead>Zone</TableHead><TableHead>Status</TableHead><TableHead>Last frame</TableHead></TableRow></TableHeader>
            <TableBody>{scope.cameraZones.map((c) => (
              <TableRow key={c.id}>
                <TableCell className="font-medium">{c.name}</TableCell>
                <TableCell><Badge variant="outline">{c.online ? "Online" : "Offline"}</Badge></TableCell>
                <TableCell>{c.lastFrame}</TableCell>
              </TableRow>
            ))}</TableBody>
          </Table></div>
        </SectionCard>
        <SectionCard title="Recent detections" padded={false}>
          <div className="overflow-x-auto"><Table>
            <TableHeader><TableRow><TableHead>Time</TableHead><TableHead>Zone</TableHead><TableHead>Detection</TableHead><TableHead>Confidence</TableHead><TableHead className="text-right">Action</TableHead></TableRow></TableHeader>
            <TableBody>{scope.detections.map((d) => (
              <TableRow key={d.id}>
                <TableCell>{d.at}</TableCell>
                <TableCell>{zoneName(d.zoneId)}</TableCell>
                <TableCell>{d.type}</TableCell>
                <TableCell className="tnum">{Math.round(d.confidence * 100)}%</TableCell>
                <TableCell className="text-right">
                  {d.handled ? (
                    <Badge variant="outline">Handled</Badge>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={!store.canEdit}
                      onClick={() => { store.markDetectionHandled(d.id); toast.success("Detection marked as handled"); }}
                    >
                      Mark handled
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}</TableBody>
          </Table></div>
        </SectionCard>
      </div>
    </>
  );
}
