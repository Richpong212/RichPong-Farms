import type { AlertSeverity, AlertStatus, StatusLevel, TaskStatus } from "./mock/types";

export const usd = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export const usd2 = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format(n);

export const num = (n: number, digits = 0) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(n);

export const prettyDate = (iso: string) => {
  if (!iso || iso === "—") return "—";
  const d = new Date(iso.length > 10 ? iso.replace(" ", "T") : `${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" });
};

/** Badge variant tokens — keeps semantic colors out of component className strings. */
export const severityTone: Record<AlertSeverity, string> = {
  Critical: "bg-destructive/10 text-destructive border-destructive/25",
  High: "bg-warning/15 text-warning-foreground border-warning/35",
  Medium: "bg-info/10 text-info border-info/25",
  Low: "bg-muted text-muted-foreground border-border",
  Information: "bg-primary-soft text-primary-soft-foreground border-primary/20",
};

export const alertStatusTone: Record<AlertStatus, string> = {
  New: "bg-destructive/10 text-destructive border-destructive/25",
  Acknowledged: "bg-info/10 text-info border-info/25",
  Assigned: "bg-primary-soft text-primary-soft-foreground border-primary/20",
  "In progress": "bg-warning/15 text-warning-foreground border-warning/35",
  Resolved: "bg-success/12 text-success border-success/30",
  Dismissed: "bg-muted text-muted-foreground border-border",
};

export const taskStatusTone: Record<TaskStatus, string> = {
  "Not started": "bg-muted text-muted-foreground border-border",
  "In progress": "bg-info/10 text-info border-info/25",
  Completed: "bg-success/12 text-success border-success/30",
  Overdue: "bg-destructive/10 text-destructive border-destructive/25",
  Cancelled: "bg-muted text-muted-foreground border-border line-through",
};

export const levelTone: Record<StatusLevel, string> = {
  good: "bg-success/12 text-success border-success/30",
  warning: "bg-warning/15 text-warning-foreground border-warning/35",
  critical: "bg-destructive/10 text-destructive border-destructive/25",
  info: "bg-info/10 text-info border-info/25",
};

export const levelLabel: Record<StatusLevel, string> = {
  good: "Good",
  warning: "Attention",
  critical: "Critical",
  info: "Info",
};

export function stockStatus(quantity: number, minimum: number): StatusLevel {
  if (quantity <= minimum * 0.5) return "critical";
  if (quantity <= minimum) return "warning";
  return "good";
}

export function daysUntil(iso?: string) {
  if (!iso) return Infinity;
  const d = new Date(`${iso}T00:00:00`).getTime();
  const t = new Date("2026-07-25T00:00:00").getTime();
  return Math.round((d - t) / 86400000);
}
