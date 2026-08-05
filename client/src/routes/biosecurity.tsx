import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { InfoBanner, PageHeader, SectionCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { disinfectants } from "@/lib/mock/data";
import { prettyDate } from "@/lib/format";
import { useFarmScope, useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/biosecurity")({
  head: () => ({
    meta: [
      { title: "Biosecurity — RG Farm" },
      { name: "description", content: "Daily biosecurity checklist, visitor log and footbath log with disinfectant records and safety guidance." },
      { property: "og:title", content: "Biosecurity — RG Farm" },
      { property: "og:description", content: "Daily biosecurity checklist, visitor log and footbath log with disinfectant records and safety guidance." },
    ],
  }),
  component: Page,
});

function Page() {
  const store = useStore();
  const scope = useFarmScope();
  const [visitor, setVisitor] = useState({ name: "", phone: "", reason: "", lastFarm: "", declaration: false, disinfected: false });
  const [bath, setBath] = useState({ entrance: "Main gate", chemical: disinfectants[0], condition: "Clean" as "Clean" | "Dirty" | "Needs replacement" });
  const done = store.biosecurity.filter((c) => c.done).length;

  return (
    <>
      <PageHeader icon={ShieldCheck} title="Biosecurity" description={`${done} of ${store.biosecurity.length} daily checks complete`} />
      <div className="mb-4"><InfoBanner tone="warning">Always follow the manufacturer's label and your veterinarian's guidance when using disinfectants. RG Farm does not provide mixing instructions.</InfoBanner></div>

      <Tabs defaultValue="checklist">
        <TabsList><TabsTrigger value="checklist">Daily checklist</TabsTrigger><TabsTrigger value="visitors">Visitor log</TabsTrigger><TabsTrigger value="footbath">Footbath log</TabsTrigger></TabsList>

        <TabsContent value="checklist" className="mt-4">
          <SectionCard title="Today's biosecurity checklist">
            <Progress value={(done / store.biosecurity.length) * 100} className="mb-4 h-2" />
            <div className="grid gap-2 sm:grid-cols-2">
              {store.biosecurity.map((c) => (
                <label key={c.id} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm">
                  <Checkbox checked={c.done} disabled={!store.canEdit} onCheckedChange={() => store.toggleBiosecurity(c.id)} />
                  <span className="min-w-0 truncate">{c.label}</span>
                </label>
              ))}
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="visitors" className="mt-4 space-y-4">
          <SectionCard title="Log a visitor">
            <div className="grid gap-3 sm:grid-cols-2">
              <div><Label htmlFor="v-name">Visitor name</Label><Input id="v-name" value={visitor.name} onChange={(e) => setVisitor({ ...visitor, name: e.target.value })} /></div>
              <div><Label htmlFor="v-phone">Phone number</Label><Input id="v-phone" value={visitor.phone} onChange={(e) => setVisitor({ ...visitor, phone: e.target.value })} /></div>
              <div><Label htmlFor="v-reason">Reason for visit</Label><Input id="v-reason" value={visitor.reason} onChange={(e) => setVisitor({ ...visitor, reason: e.target.value })} /></div>
              <div><Label htmlFor="v-last">Last poultry farm visited</Label><Input id="v-last" value={visitor.lastFarm} onChange={(e) => setVisitor({ ...visitor, lastFarm: e.target.value })} /></div>
              <label className="flex items-center gap-2 text-sm"><Switch checked={visitor.declaration} onCheckedChange={(v) => setVisitor({ ...visitor, declaration: v })} /> Biosecurity declaration signed</label>
              <label className="flex items-center gap-2 text-sm"><Switch checked={visitor.disinfected} onCheckedChange={(v) => setVisitor({ ...visitor, disinfected: v })} /> Disinfection completed</label>
            </div>
            <Button className="mt-4" disabled={!store.canEdit} onClick={() => {
              if (!visitor.name.trim()) { toast.error("Visitor name is required"); return; }
              store.addVisitorLog({ farmId: store.activeFarmId, name: visitor.name, phone: visitor.phone, reason: visitor.reason, arrival: "2026-07-25 " + new Date().toTimeString().slice(0, 5), lastFarmVisited: visitor.lastFarm || "Not stated", declaration: visitor.declaration, disinfected: visitor.disinfected, staffId: scope.staff[0]?.id ?? "staff-1" });
              setVisitor({ name: "", phone: "", reason: "", lastFarm: "", declaration: false, disinfected: false });
              toast.success("Visitor logged");
            }}>Log visitor</Button>
          </SectionCard>
          <SectionCard padded={false}>
            <div className="overflow-x-auto"><Table>
              <TableHeader><TableRow><TableHead>Visitor</TableHead><TableHead>Phone</TableHead><TableHead>House</TableHead><TableHead>Reason</TableHead><TableHead>Arrival</TableHead><TableHead>Departure</TableHead><TableHead>Declaration</TableHead><TableHead>Disinfected</TableHead></TableRow></TableHeader>
              <TableBody>{scope.visitorLogs.map((v) => (
                <TableRow key={v.id}><TableCell className="font-medium">{v.name}</TableCell><TableCell>{v.phone}</TableCell><TableCell>{v.houseId ? store.houseName(v.houseId) : "—"}</TableCell><TableCell>{v.reason}</TableCell><TableCell>{v.arrival}</TableCell><TableCell>{v.departure ?? "On site"}</TableCell>
                <TableCell><Badge variant="outline" className={v.declaration ? "border-success/30 bg-success/12 text-success" : "border-destructive/25 bg-destructive/10 text-destructive"}>{v.declaration ? "Signed" : "Missing"}</Badge></TableCell>
                <TableCell><Badge variant="outline">{v.disinfected ? "Yes" : "No"}</Badge></TableCell></TableRow>
              ))}</TableBody>
            </Table></div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="footbath" className="mt-4 space-y-4">
          <SectionCard title="Record a footbath change">
            <div className="grid gap-3 sm:grid-cols-3">
              <div><Label htmlFor="b-ent">Farm entrance</Label><Input id="b-ent" value={bath.entrance} onChange={(e) => setBath({ ...bath, entrance: e.target.value })} /></div>
              <div><Label>Chemical used</Label><Select value={bath.chemical} onValueChange={(v) => setBath({ ...bath, chemical: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{disinfectants.map((d) => (<SelectItem key={d} value={d}>{d}</SelectItem>))}</SelectContent></Select></div>
              <div><Label>Condition of solution</Label><Select value={bath.condition} onValueChange={(v) => setBath({ ...bath, condition: v as typeof bath.condition })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{["Clean", "Dirty", "Needs replacement"].map((c) => (<SelectItem key={c} value={c}>{c}</SelectItem>))}</SelectContent></Select></div>
            </div>
            <Button className="mt-4" disabled={!store.canEdit} onClick={() => {
              store.addFootbathLog({ farmId: store.activeFarmId, entrance: bath.entrance, date: "2026-07-25", time: new Date().toTimeString().slice(0, 5), chemical: bath.chemical, dilution: "Recorded per label", staffId: scope.staff[0]?.id ?? "staff-1", condition: bath.condition, replacementTime: "18:00" });
              toast.success("Footbath log recorded");
            }}>Save log</Button>
          </SectionCard>
          <SectionCard padded={false}>
            <div className="overflow-x-auto"><Table>
              <TableHeader><TableRow><TableHead>Entrance</TableHead><TableHead>Date</TableHead><TableHead>Time</TableHead><TableHead>Chemical</TableHead><TableHead>Dilution</TableHead><TableHead>Responsible</TableHead><TableHead>Condition</TableHead><TableHead>Replacement</TableHead></TableRow></TableHeader>
              <TableBody>{scope.footbathLogs.map((f) => (
                <TableRow key={f.id}><TableCell className="font-medium">{f.entrance}</TableCell><TableCell>{prettyDate(f.date)}</TableCell><TableCell>{f.time}</TableCell><TableCell>{f.chemical}</TableCell><TableCell>{f.dilution}</TableCell><TableCell>{store.staffName(f.staffId)}</TableCell>
                <TableCell><Badge variant="outline" className={f.condition === "Clean" ? "border-success/30 bg-success/12 text-success" : "border-warning/35 bg-warning/12 text-warning-foreground"}>{f.condition}</Badge></TableCell><TableCell>{f.replacementTime}</TableCell></TableRow>
              ))}</TableBody>
            </Table></div>
          </SectionCard>
        </TabsContent>
      </Tabs>
    </>
  );
}
