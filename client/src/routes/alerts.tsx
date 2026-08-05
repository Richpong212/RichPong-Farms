import { createFileRoute } from "@tanstack/react-router";
import { Bell } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { FilterBar } from "@/components/farm/FilterBar";
import { EmptyState, InfoBanner, KeyValue, PageHeader, SectionCard, StatCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { alertStatusTone, severityTone } from "@/lib/format";
import { useFarmScope, useStore } from "@/lib/mock/store";
import type { AlertCategory, AlertSeverity, AlertStatus } from "@/lib/mock/types";

export const Route = createFileRoute("/alerts")({
  head: () => ({
    meta: [
      { title: "Alert Centre — RG Farm" },
      { name: "description", content: "Acknowledge, assign, progress and resolve farm alerts, and configure categories, thresholds, recipients and alert rules." },
      { property: "og:title", content: "Alert Centre — RG Farm" },
      { property: "og:description", content: "Acknowledge, assign, progress and resolve farm alerts, and configure categories, thresholds, recipients and alert rules." },
    ],
  }),
  component: Page,
});

const severities: AlertSeverity[] = ["Critical", "High", "Medium", "Low", "Information"];
const statuses: AlertStatus[] = ["New", "Acknowledged", "Assigned", "In progress", "Resolved", "Dismissed"];
const categories: AlertCategory[] = ["Feed","Water","Temperature","Humidity","Mortality","Bird health","Vaccination","Biosecurity","Inventory","Egg production","Equipment","Finance","Staff tasks","AI camera","Environment"];
const channels = ["In-app", "Email", "SMS", "WhatsApp", "Push notification"] as const;

function Page() {
  const store = useStore();
  const scope = useFarmScope();
  const cfg = store.alertConfig;
  const [severity, setSeverity] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");
  const [category, setCategory] = useState<string>("all");
  const [assignee, setAssignee] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [rule, setRule] = useState({ name: "", category: "Temperature" as AlertCategory, metric: "House temperature", operator: "above" as "above" | "below" | "outside range" | "overdue" | "incomplete", value: "", severity: "High" as AlertSeverity });

  const filtered = scope.alerts.filter((a) =>
    (severity === "all" || a.severity === severity) &&
    (status === "all" || a.status === status) &&
    (category === "all" || a.category === category) &&
    (assignee === "all" || a.assignedTo === assignee) &&
    `${a.title} ${a.description}`.toLowerCase().includes(search.toLowerCase()));

  const active = scope.alerts.filter((a) => !["Resolved", "Dismissed"].includes(a.status));
  const openAlert = scope.alerts.find((a) => a.id === openId);

  return (
    <>
      <PageHeader icon={Bell} title="Alert Centre" description={store.activeFarm.name} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard label="Critical alerts" value={active.filter((a) => a.severity === "Critical").length} tone="danger" />
        <StatCard label="New alerts" value={scope.alerts.filter((a) => a.status === "New").length} tone="warning" />
        <StatCard label="Assigned" value={scope.alerts.filter((a) => a.status === "Assigned").length} tone="info" />
        <StatCard label="Unacknowledged" value={scope.alerts.filter((a) => a.status === "New").length} />
        <StatCard label="Resolved today" value={scope.alerts.filter((a) => a.status === "Resolved").length} tone="success" />
        <StatCard label="Total active" value={active.length} />
      </div>

      <Tabs defaultValue="centre">
        <TabsList><TabsTrigger value="centre">Alert centre</TabsTrigger><TabsTrigger value="config">Configuration</TabsTrigger><TabsTrigger value="rules">Alert rules</TabsTrigger></TabsList>

        <TabsContent value="centre" className="mt-4 space-y-4">
          <FilterBar showRange={false} />
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
            <Input placeholder="Search alerts" value={search} onChange={(e) => setSearch(e.target.value)} />
            <Select value={severity} onValueChange={setSeverity}><SelectTrigger><SelectValue placeholder="Severity" /></SelectTrigger><SelectContent><SelectItem value="all">All severities</SelectItem>{severities.map((s) => (<SelectItem key={s} value={s}>{s}</SelectItem>))}</SelectContent></Select>
            <Select value={status} onValueChange={setStatus}><SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger><SelectContent><SelectItem value="all">All statuses</SelectItem>{statuses.map((s) => (<SelectItem key={s} value={s}>{s}</SelectItem>))}</SelectContent></Select>
            <Select value={category} onValueChange={setCategory}><SelectTrigger><SelectValue placeholder="Category" /></SelectTrigger><SelectContent><SelectItem value="all">All categories</SelectItem>{categories.map((s) => (<SelectItem key={s} value={s}>{s}</SelectItem>))}</SelectContent></Select>
            <Select value={assignee} onValueChange={setAssignee}><SelectTrigger><SelectValue placeholder="Assignee" /></SelectTrigger><SelectContent><SelectItem value="all">Anyone</SelectItem>{scope.staff.map((s) => (<SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>))}</SelectContent></Select>
          </div>

          {filtered.length === 0 ? (
            <EmptyState icon={Bell} title="No alerts match these filters" description="Try clearing a filter to see more." />
          ) : (
            <div className="space-y-3">
              {filtered.map((a) => (
                <article key={a.id} className="card-surface p-4">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                    <div className="min-w-0">
                      <h2 className="truncate text-sm font-bold">{a.title}</h2>
                      <p className="mt-0.5 text-sm text-muted-foreground">{a.description}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{a.category} · {store.houseName(a.houseId)} · {a.createdAt} · {store.staffName(a.assignedTo)}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <Badge variant="outline" className={severityTone[a.severity]}>{a.severity}</Badge>
                      <Badge variant="outline" className={alertStatusTone[a.status]}>{a.status}</Badge>
                    </div>
                  </div>
                  <p className="mt-2 text-xs"><span className="font-semibold">Recommended action:</span> {a.recommendedAction}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" disabled={!store.canEdit} onClick={() => { store.updateAlertStatus(a.id, "Acknowledged", store.user.name); toast.success("Alert acknowledged"); }}>Acknowledge</Button>
                    <Select onValueChange={(v) => { store.assignAlert(a.id, v); toast.success(`Assigned to ${store.staffName(v)}`); }}>
                      <SelectTrigger className="h-8 w-40"><SelectValue placeholder="Assign to" /></SelectTrigger>
                      <SelectContent>{scope.staff.map((s) => (<SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>))}</SelectContent>
                    </Select>
                    <Button size="sm" variant="outline" disabled={!store.canEdit} onClick={() => { store.updateAlertStatus(a.id, "In progress"); toast.success("Marked in progress"); }}>In progress</Button>
                    <Button size="sm" disabled={!store.canEdit} onClick={() => { store.updateAlertStatus(a.id, "Resolved", store.user.name); toast.success("Alert resolved"); }}>Resolve</Button>
                    <Button size="sm" variant="ghost" disabled={!store.canEdit} onClick={() => { store.updateAlertStatus(a.id, "Dismissed", store.user.name); toast.success("Alert dismissed"); }}>Dismiss</Button>
                    <Button size="sm" variant="ghost" onClick={() => setOpenId(a.id)}>Details</Button>
                  </div>
                </article>
              ))}
            </div>
          )}

          <Dialog open={!!openAlert} onOpenChange={(o) => !o && setOpenId(null)}>
            <DialogContent>
              <DialogHeader><DialogTitle>{openAlert?.title}</DialogTitle><DialogDescription>{openAlert?.description}</DialogDescription></DialogHeader>
              {openAlert && (
                <div className="space-y-4">
                  <KeyValue items={[{ label: "Severity", value: openAlert.severity }, { label: "Category", value: openAlert.category }, { label: "Status", value: openAlert.status }, { label: "Farm", value: store.farmName(openAlert.farmId) }, { label: "House", value: store.houseName(openAlert.houseId) }, { label: "Flock", value: store.flockName(openAlert.flockId) }]} />
                  <div>
                    <p className="mb-1.5 text-xs font-semibold uppercase text-muted-foreground">Activity timeline</p>
                    <ol className="space-y-1.5 border-l border-border pl-3 text-xs text-muted-foreground">
                      {openAlert.timeline.map((t, i) => (<li key={i}>{t.at} — {t.text}</li>))}
                    </ol>
                  </div>
                  {openAlert.notes.length > 0 && (
                    <ul className="space-y-1 text-sm">{openAlert.notes.map((n, i) => (<li key={i}>• {n}</li>))}</ul>
                  )}
                  <div>
                    <Label htmlFor="note">Add a note</Label>
                    <Textarea id="note" rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
                  </div>
                </div>
              )}
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpenId(null)}>Close</Button>
                <Button disabled={!note.trim()} onClick={() => { if (openAlert) { store.addAlertNote(openAlert.id, note); setNote(""); toast.success("Note added"); } }}>Save note</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </TabsContent>

        <TabsContent value="config" className="mt-4 space-y-4">
          <InfoBanner>Notification settings are frontend-only in this demo and are not connected to any provider.</InfoBanner>
          <div className="grid gap-4 lg:grid-cols-2">
            <SectionCard title="Categories & severity">
              <div className="grid gap-2 sm:grid-cols-2">
                {categories.map((c) => (
                  <label key={c} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm">
                    <Checkbox checked={cfg.categories.includes(c)} onCheckedChange={(v) => store.updateAlertConfig({ categories: v ? [...cfg.categories, c] : cfg.categories.filter((x) => x !== c) })} />
                    <span className="min-w-0 truncate">{c}</span>
                  </label>
                ))}
              </div>
              <div className="mt-4"><Label>Minimum alert severity</Label>
                <Select value={cfg.minimumSeverity} onValueChange={(v) => store.updateAlertConfig({ minimumSeverity: v as AlertSeverity })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{severities.map((s) => (<SelectItem key={s} value={s}>{s}</SelectItem>))}</SelectContent></Select>
              </div>
            </SectionCard>

            <SectionCard title="Delivery">
              <div className="space-y-2">
                {channels.map((ch) => (
                  <label key={ch} className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm">
                    <span>{ch}</span>
                    <Switch checked={cfg.channels[ch]} onCheckedChange={(v) => store.updateAlertConfig({ channels: { ...cfg.channels, [ch]: v } })} />
                  </label>
                ))}
              </div>
              <div className="mt-4 space-y-2">
                <label className="flex items-center justify-between text-sm"><span>Immediate alerts</span><Switch checked={cfg.immediate} onCheckedChange={(v) => store.updateAlertConfig({ immediate: v })} /></label>
                <label className="flex items-center justify-between text-sm"><span>Daily alert summary</span><Switch checked={cfg.dailySummary} onCheckedChange={(v) => store.updateAlertConfig({ dailySummary: v })} /></label>
                <label className="flex items-center justify-between text-sm"><span>Weekly farm report</span><Switch checked={cfg.weeklyReport} onCheckedChange={(v) => store.updateAlertConfig({ weeklyReport: v })} /></label>
                <label className="flex items-center justify-between text-sm"><span>Quiet hours ({cfg.quietHours.from}–{cfg.quietHours.to})</span><Switch checked={cfg.quietHours.enabled} onCheckedChange={(v) => store.updateAlertConfig({ quietHours: { ...cfg.quietHours, enabled: v } })} /></label>
              </div>
            </SectionCard>

            <SectionCard title="Recipients & escalation">
              <div className="grid gap-2">
                {scope.staff.map((s) => (
                  <label key={s.id} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm">
                    <Checkbox checked={cfg.recipients.includes(s.id)} onCheckedChange={(v) => store.updateAlertConfig({ recipients: v ? [...cfg.recipients, s.id] : cfg.recipients.filter((x) => x !== s.id) })} />
                    <span className="min-w-0 truncate">{s.name} · {s.role}</span>
                  </label>
                ))}
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div><Label htmlFor="esc">Escalation time (minutes)</Label><Input id="esc" type="number" value={cfg.escalationMinutes} onChange={(e) => store.updateAlertConfig({ escalationMinutes: Number(e.target.value) })} /></div>
                <div><Label htmlFor="emerg">Emergency contact</Label><Input id="emerg" value={cfg.emergencyContact} onChange={(e) => store.updateAlertConfig({ emergencyContact: e.target.value })} /></div>
                <div className="sm:col-span-2"><Label>Default staff assignment</Label>
                  <Select value={cfg.defaultAssignee} onValueChange={(v) => store.updateAlertConfig({ defaultAssignee: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{scope.staff.map((s) => (<SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>))}</SelectContent></Select>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="Farm-specific thresholds">
              <div className="grid gap-3 sm:grid-cols-2">
                {([["tempMin", "Min temperature (°C)"], ["tempMax", "Max temperature (°C)"], ["humidityMin", "Min humidity (%)"], ["humidityMax", "Max humidity (%)"], ["feedBagsMin", "Minimum feed bags"], ["mortalityPct", "Mortality alert (%)"]] as const).map(([key, label]) => (
                  <div key={key}><Label htmlFor={key}>{label}</Label>
                    <Input id={key} type="number" value={cfg.thresholds[key]} onChange={(e) => store.updateAlertConfig({ thresholds: { ...cfg.thresholds, [key]: Number(e.target.value) } })} />
                  </div>
                ))}
              </div>
              <Button className="mt-4" onClick={() => toast.success("Alert configuration saved")}>Save configuration</Button>
            </SectionCard>
          </div>
        </TabsContent>

        <TabsContent value="rules" className="mt-4 space-y-4">
          <SectionCard title="Create an alert rule">
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
              <div><Label htmlFor="r-name">Rule name</Label><Input id="r-name" value={rule.name} onChange={(e) => setRule({ ...rule, name: e.target.value })} /></div>
              <div><Label>Category</Label><Select value={rule.category} onValueChange={(v) => setRule({ ...rule, category: v as AlertCategory })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{categories.map((c) => (<SelectItem key={c} value={c}>{c}</SelectItem>))}</SelectContent></Select></div>
              <div><Label>Condition</Label><Select value={rule.operator} onValueChange={(v) => setRule({ ...rule, operator: v as typeof rule.operator })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{["above", "below", "outside range", "overdue", "incomplete"].map((o) => (<SelectItem key={o} value={o}>{o}</SelectItem>))}</SelectContent></Select></div>
              <div><Label htmlFor="r-val">Value</Label><Input id="r-val" value={rule.value} onChange={(e) => setRule({ ...rule, value: e.target.value })} placeholder="31 °C" /></div>
              <div><Label>Severity</Label><Select value={rule.severity} onValueChange={(v) => setRule({ ...rule, severity: v as AlertSeverity })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{severities.map((s) => (<SelectItem key={s} value={s}>{s}</SelectItem>))}</SelectContent></Select></div>
            </div>
            <Button className="mt-4" disabled={!store.canEdit} onClick={() => {
              if (!rule.name.trim() || !rule.value.trim()) { toast.error("Rule name and value are required"); return; }
              store.createAlertRule({ farmId: store.activeFarmId, name: rule.name, category: rule.category, metric: rule.metric, operator: rule.operator, value: rule.value, severity: rule.severity, enabled: true });
              setRule({ ...rule, name: "", value: "" });
              toast.success("Alert rule created");
            }}>Add rule</Button>
          </SectionCard>

          <SectionCard padded={false}>
            <div className="overflow-x-auto"><Table>
              <TableHeader><TableRow><TableHead>Rule</TableHead><TableHead>Category</TableHead><TableHead>Condition</TableHead><TableHead>Severity</TableHead><TableHead>Enabled</TableHead><TableHead /></TableRow></TableHeader>
              <TableBody>{scope.alertRules.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{r.name}</TableCell>
                  <TableCell>{r.category}</TableCell>
                  <TableCell>{r.metric} {r.operator} {r.value}</TableCell>
                  <TableCell><Badge variant="outline" className={severityTone[r.severity]}>{r.severity}</Badge></TableCell>
                  <TableCell><Switch checked={r.enabled} onCheckedChange={(v) => store.updateAlertRule(r.id, { enabled: v })} /></TableCell>
                  <TableCell><Button size="sm" variant="ghost" onClick={() => { store.deleteAlertRule(r.id); toast.success("Rule deleted"); }}>Delete</Button></TableCell>
                </TableRow>
              ))}</TableBody>
            </Table></div>
          </SectionCard>
        </TabsContent>
      </Tabs>
    </>
  );
}
