import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Egg, Menu, Search, ShieldCheck } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navGroups, navItems } from "@/lib/nav";
import { useStore } from "@/lib/mock/store";
import type { StaffRole } from "@/lib/mock/types";
import { cn } from "@/lib/utils";

const roles: StaffRole[] = [
  "Farm Owner",
  "Farm Manager",
  "Supervisor",
  "Farm Worker",
  "Veterinarian",
  "Accountant",
  "Viewer",
];

function Brand() {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
        <Egg className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-base font-extrabold leading-tight">RG Farm</span>
        <span className="block truncate text-[11px] text-muted-foreground">
          Manage your poultry farm from one place.
        </span>
      </span>
    </Link>
  );
}

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const { can, alerts, activeFarmId } = useStore();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const openAlerts = alerts.filter(
    (a) => a.farmId === activeFarmId && !["Resolved", "Dismissed"].includes(a.status),
  ).length;

  return (
    <nav className="space-y-5 pb-8">
      {navGroups.map((group) => {
        const items = navItems.filter((i) => i.group === group && can(i.module));
        if (!items.length) return null;
        return (
          <div key={group}>
            <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {group}
            </p>
            <ul className="space-y-0.5">
              {items.map((item) => {
                const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={onNavigate}
                      className={cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        active
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      <item.icon className="size-4 shrink-0" />
                      <span className="min-w-0 flex-1 truncate">{item.label}</span>
                      {item.module === "alerts" && openAlerts > 0 && (
                        <span className="num rounded-full bg-destructive px-1.5 py-0.5 text-[10px] font-bold text-destructive-foreground">
                          {openAlerts}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

function FarmSwitcher() {
  const { farms, activeFarm, setActiveFarmId } = useStore();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="max-w-[62vw] justify-between gap-2 sm:max-w-none">
          <span className="truncate text-sm font-semibold">{activeFarm.name}</span>
          <ChevronDown className="size-4 shrink-0 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72">
        <DropdownMenuLabel>Switch farm</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {farms.map((farm) => (
          <DropdownMenuItem
            key={farm.id}
            onSelect={() => setActiveFarmId(farm.id)}
            className="flex-col items-start gap-0.5"
          >
            <span className="text-sm font-medium">{farm.name}</span>
            <span className="text-xs text-muted-foreground">
              {farm.location} · {farm.status}
            </span>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/farms">Manage farms</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function RoleSwitcher() {
  const { role, setRole, user } = useStore();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-10 gap-2 px-2">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-soft text-xs font-bold text-primary-soft-foreground">
            {user.avatarInitials}
          </span>
          <span className="hidden text-left md:block">
            <span className="block text-xs font-semibold leading-tight">{user.name}</span>
            <span className="block text-[11px] text-muted-foreground">{role}</span>
          </span>
          <ChevronDown className="size-4 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="flex items-center gap-2">
          <ShieldCheck className="size-4" /> Preview role (demo)
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={role} onValueChange={(v) => setRole(v as StaffRole)}>
          {roles.map((r) => (
            <DropdownMenuRadioItem key={r} value={r}>
              {r}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/settings">Account settings 00</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { role } = useStore();

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
        <div className="px-4 py-4">
          <Brand />
        </div>
        <ScrollArea className="flex-1 px-2">
          <NavList />
        </ScrollArea>
        <div className="border-t border-sidebar-border p-3">
          <Badge variant="outline" className="w-full justify-center border-primary/20 bg-primary-soft text-primary-soft-foreground">
            Demo data · {role}
          </Badge>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-border bg-card/85 backdrop-blur">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-2">
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open navigation">
                    <Menu className="size-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[85vw] max-w-xs bg-sidebar p-0">
                  <SheetTitle className="sr-only">Navigation</SheetTitle>
                  <div className="px-4 py-4">
                    <Brand />
                  </div>
                  <ScrollArea className="h-[calc(100dvh-5rem)] px-2">
                    <NavList onNavigate={() => setOpen(false)} />
                  </ScrollArea>
                </SheetContent>
              </Sheet>
              <FarmSwitcher />
              <div className="relative hidden xl:block">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search flocks, tasks, alerts…" className="w-64 pl-9" />
              </div>
            </div>
            <RoleSwitcher />
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
