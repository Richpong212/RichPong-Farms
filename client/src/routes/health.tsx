import { createFileRoute } from "@tanstack/react-router";
import { HeartPulse } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { FilterBar } from "@/components/farm/FilterBar";
import { EmptyState, PageHeader, SectionCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { prettyDate } from "@/lib/format";
import { useFarmScope, useStore } from "@/lib/mock/store";
import type { HealthSign } from "@/lib/mock/types";

export const Route = createFileRoute("/health")({
  head: () => ({
    meta: [
      { title: "Health Management — RG Farm" },
      { name: "description", content: "Record daily health checks, clinical signs, affected birds, vet contact and follow-up tasks with a full history timeline." },
      { property: "og:title", content: "Health Management — RG Farm" },
      { property: "og:description", content: "Record daily health checks, clinical signs, affected birds, vet contact and follow-up tasks with a full history timeline." },
    ],
  }),
  component: Page,
});

const signs: HealthSign[] = ["Coughing","Sneezing","Diarrhoea","Lameness","Poor appetite","Low water intake","Unusual noise","Weak birds","Isolated birds","Feather loss","Eye or nose discharge","Sudden mortality","Reduced egg production"];

function Page() {
  const store = useStore();
  const scope = useFarmScope();
  const [selected, setSelected] = useState<HealthSign[]>([]);
  const [houseId, setHouseId] = useState(scope.houses[0]?.id ?? "");
  const [flockId, setFlockId] = useState(scope.allFlocks[0]?.id ?? "");
  const [staffId, setStaffId] = useState(scope.staff[0]?.id ?? "");
  const [affected, setAffected] = useState("0");
  const [notes, setNotes] = useState("");
  const [vet, setVet] = useState(false);
  const [image, setImage] = useState(false);
  const [makeAlert, setMakeAlert] = useState(true);
  const [makeTask, setMakeTask] = useState(true);

  const submit = () => {
    if (selected.length === 0) { toast.error("Select at least one observation"); return; }
    store.addHealthObservation({
      farmId: store.activeFarmId, houseId, flockId, date: "2026-07-25", signs: selected,
      affectedBirds: Number(affected) || 0, notes, staffId, vetContacted: vet, imagePlaceholder: image,
      severity: Number(affected) > 10 ? "High" : Number(affected) > 3 ? "Medium" : "Low",
    });
    if (makeAlert) store.createAlert({ title: `Health observation: ${selected[0]}`, category: "Bird health", description: notes || selected.join(", "), houseId, flockId, severity: "High", recommendedAction: "Inspect affected birds and consider veterinary advice." });
    if (makeTask) store.createTask({ farmId: store.activeFarmId, houseId, flockId, title: `Follow up: ${selected[0]}`, description: notes, assignedTo: staffId, dueDate: "2026-07-26", dueTime: "08:00", priority: "High", status: "Not started", recurrence: "None", checklist: [] });
    toast.success("Observation recorded");
    setSelected([]); setNotes(""); setAffected("0");
  };

  return (
    <>
      <PageHeader icon={HeartPulse} title="Health Management" description="Daily health checks and observation history" />
      <FilterBar showRange={false} />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <SectionCard title="Daily health check" description="Tick everything you observed today">
          <div className="grid gap-2 sm:grid-cols-2">
            {signs.map((sign) => (
              <label key={sign} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm">
                <Checkbox checked={selected.includes(sign)} onCheckedChange={(v) => setSelected((prev) => (v ? [...prev, sign] : prev.filter((s) => s !== sign)))} />
                <span className="min-w-0 truncate">{sign}</span>
              </label>
            ))}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <Label>Poultry house</Label>
              <Select value={houseId} onValueChange={setHouseId}><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>{scope.houses.map((h) => (<SelectItem key={h.id} value={h.id}>{h.name}</SelectItem>))}</SelectContent></Select>
            </div>
            <div>
              <Label>Flock</Label>
              <Select value={flockId} onValueChange={setFlockId}><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>{scope.allFlocks.map((f) => (<SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>))}</SelectContent></Select>
            </div>
            <div>
              <Label htmlFor="aff">Affected birds</Label>
              <Input id="aff" type="number" value={affected} onChange={(e) => setAffected(e.target.value)} />
            </div>
            <div>
              <Label>Staff member</Label>
              <Select value={staffId} onValueChange={setStaffId}><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>{scope.staff.map((s) => (<SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>))}</SelectContent></Select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="What did you see?" />
            </div>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <label className="flex items-center gap-2 text-sm"><Switch checked={image} onCheckedChange={setImage} /> Attach placeholder image</label>
            <label className="flex items-center gap-2 text-sm"><Switch checked={vet} onCheckedChange={setVet} /> Veterinarian contacted</label>
            <label className="flex items-center gap-2 text-sm"><Switch checked={makeAlert} onCheckedChange={setMakeAlert} /> Create an alert</label>
            <label className="flex items-center gap-2 text-sm"><Switch checked={makeTask} onCheckedChange={setMakeTask} /> Create a follow-up task</label>
          </div>
          <Button className="mt-4" onClick={submit} disabled={!store.canEdit}>Record observation</Button>
        </SectionCard>

        <SectionCard title="Health history" description="Most recent first">
          {scope.healthObservations.length === 0 ? (
            <EmptyState icon={HeartPulse} title="No observations yet" />
          ) : (
            <ol className="relative space-y-4 border-l border-border pl-4">
              {scope.healthObservations.map((h) => (
                <li key={h.id}>
                  <span className="absolute -left-[5px] mt-1.5 size-2.5 rounded-full bg-primary" />
                  <p className="text-sm font-semibold">{h.signs.join(", ")}</p>
                  <p className="text-xs text-muted-foreground">{prettyDate(h.date)} · {store.houseName(h.houseId)} · {h.affectedBirds} birds</p>
                  <p className="mt-1 text-sm text-muted-foreground">{h.notes}</p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    <Badge variant="outline">{h.severity}</Badge>
                    {h.vetContacted && <Badge variant="outline">Vet contacted</Badge>}
                    {h.imagePlaceholder && <Badge variant="outline">Image attached</Badge>}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </SectionCard>
      </div>
    </>
  );
}
