import { Settings as SettingsIcon } from "lucide-react";
import { toast } from "sonner";

import { InfoBanner, KeyValue, PageHeader, SectionCard } from "@/components/farm/Primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { createFileRoute } from "@tanstack/react-router";
import { useStore } from "@/lib/mock/store";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — RG Farm" },
      { name: "description", content: "Account details, farm preferences and notification settings for RG Farm." },
      { property: "og:title", content: "Settings — RG Farm" },
      { property: "og:description", content: "Account details, farm preferences and notification settings for RG Farm." },
    ],
  }),
  component: Page,
});

function Page() {
  const store = useStore();
  const cfg = store.alertConfig;

  return (
    <>
      <PageHeader icon={SettingsIcon} title="Settings" description="Account and farm preferences" />
      <div className="mb-4"><InfoBanner>This demo keeps all settings in local frontend state, so changes reset on reload.</InfoBanner></div>
      <div className="grid gap-4 lg:grid-cols-2">
        <SectionCard title="Account">
          <div className="space-y-3">
            <div><Label htmlFor="s-name">Name</Label><Input id="s-name" defaultValue={store.user.name} /></div>
            <div><Label htmlFor="s-role">Role</Label><Input id="s-role" value={store.user.role} readOnly /></div>
            <div><Label htmlFor="s-phone">Emergency contact</Label><Input id="s-phone" defaultValue={cfg.emergencyContact} /></div>
          </div>
          <Button className="mt-4" onClick={() => toast.success("Account settings saved")}>Save changes</Button>
        </SectionCard>
        <SectionCard title="Active farm">
          <KeyValue items={[
            { label: "Farm", value: store.activeFarm.name },
            { label: "Location", value: store.activeFarm.location },
            { label: "Houses", value: String(store.houses.filter((h) => h.farmId === store.activeFarm.id).length) },
            { label: "Owner", value: store.activeFarm.owner },

          ]} />
        </SectionCard>
        <SectionCard title="Notifications">
          <div className="space-y-2">
            <label className="flex items-center justify-between text-sm"><span>Immediate alerts</span><Switch checked={cfg.immediate} onCheckedChange={(v) => store.updateAlertConfig({ immediate: v })} /></label>
            <label className="flex items-center justify-between text-sm"><span>Daily summary</span><Switch checked={cfg.dailySummary} onCheckedChange={(v) => store.updateAlertConfig({ dailySummary: v })} /></label>
            <label className="flex items-center justify-between text-sm"><span>Weekly report</span><Switch checked={cfg.weeklyReport} onCheckedChange={(v) => store.updateAlertConfig({ weeklyReport: v })} /></label>
          </div>
        </SectionCard>
      </div>
    </>
  );
}
