import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFarmScope, useStore } from "@/lib/mock/store";

/**
 * Shared farm / house / flock / date-range filter used by dashboard-style pages.
 * Reads and writes the filter slice in the store so every page stays in sync.
 */
export function FilterBar({ showRange = true }: { showRange?: boolean }) {
  const { filters, setFilters, farms, activeFarm, setActiveFarmId } = useStore();
  const { houses, allFlocks } = useFarmScope();

  const flockOptions = allFlocks.filter((f) => filters.houseId === "all" || f.houseId === filters.houseId);

  return (
    <div className="card-surface mb-6 grid gap-3 p-3 sm:p-4 md:grid-cols-2 xl:grid-cols-5">
      <div className="min-w-0">
        <Label className="mb-1.5 block text-xs text-muted-foreground">Farm</Label>
        <Select value={activeFarm.id} onValueChange={setActiveFarmId}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {farms.map((f) => (
              <SelectItem key={f.id} value={f.id}>
                {f.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="min-w-0">
        <Label className="mb-1.5 block text-xs text-muted-foreground">Poultry house</Label>
        <Select
          value={filters.houseId}
          onValueChange={(v) => setFilters({ houseId: v, flockId: "all" })}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All houses</SelectItem>
            {houses.map((h) => (
              <SelectItem key={h.id} value={h.id}>
                {h.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="min-w-0">
        <Label className="mb-1.5 block text-xs text-muted-foreground">Flock</Label>
        <Select value={filters.flockId} onValueChange={(v) => setFilters({ flockId: v })}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All flocks</SelectItem>
            {flockOptions.map((f) => (
              <SelectItem key={f.id} value={f.id}>
                {f.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {showRange && (
        <div className="min-w-0">
          <Label className="mb-1.5 block text-xs text-muted-foreground">Date range</Label>
          <Select
            value={filters.range}
            onValueChange={(v) => setFilters({ range: v as typeof filters.range })}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="flex items-end">
        <Button
          variant="outline"
          className="w-full"
          onClick={() => setFilters({ houseId: "all", flockId: "all", range: "7d" })}
        >
          Reset filters
        </Button>
      </div>
    </div>
  );
}
