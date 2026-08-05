import { ClipboardList } from "lucide-react";
import { toast } from "sonner";

import { PageHeader, SectionCard, StatCard } from "@/components/farm/Primitives";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { createFileRoute } from "@tanstack/react-router";
import { useFarmScope, useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/tasks")({
  head: () => ({
    meta: [
      { title: "Tasks — RG Farm" },
      { name: "description", content: "Daily poultry farm tasks with assignees, due times and completion tracking." },
      { property: "og:title", content: "Tasks — RG Farm" },
      { property: "og:description", content: "Daily poultry farm tasks with assignees, due times and completion tracking." },
    ],
  }),
  component: Page,
});

function Page() {
  const store = useStore();
  const scope = useFarmScope();
  const done = scope.tasks.filter((t) => t.status === "Completed").length;

  return (
    <>
      <PageHeader icon={ClipboardList} title="Tasks" description={`${done} of ${scope.tasks.length} tasks complete`} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Open tasks" value={scope.tasks.length - done} tone="warning" />
        <StatCard label="Completed" value={done} tone="success" />
        <StatCard label="High priority" value={scope.tasks.filter((t) => t.priority === "High").length} tone="danger" />
        <StatCard label="Recurring" value={scope.tasks.filter((t) => t.recurrence !== "None").length} tone="info" />
      </div>
      <SectionCard title="Today's tasks">
        <ul className="space-y-2">
          {scope.tasks.map((t) => {
            const complete = t.status === "Completed";
            return (
              <li key={t.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-border px-3 py-2">
                <Checkbox
                  checked={complete}
                  disabled={!store.canEdit}
                  onCheckedChange={() => {
                    store.setTaskStatus(t.id, complete ? "Not started" : "Completed");
                    toast.success(complete ? "Task reopened" : "Task completed");
                  }}
                />
                <div className="min-w-0">
                  <p className={`truncate text-sm font-semibold ${complete ? "text-muted-foreground line-through" : ""}`}>{t.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {store.houseName(t.houseId)} · {store.staffName(t.assignedTo)} · due {t.dueTime}
                  </p>
                </div>
                <Badge variant="outline" className="shrink-0">{t.priority}</Badge>
              </li>
            );
          })}
        </ul>
      </SectionCard>
    </>
  );
}
