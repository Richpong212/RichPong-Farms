import {
  Bell,
  Bird,
  Boxes,
  Building2,
  Camera,
  ClipboardCheck,
  Droplets,
  Egg,
  FileBarChart,
  Gauge,
  HeartPulse,
  LayoutDashboard,
  ListChecks,
  Settings,
  ShieldCheck,
  Syringe,
  Users,
  Wallet,
  Wheat,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { ModuleKey } from "./mock/types";

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  module: ModuleKey;
  group: "Overview" | "Operations" | "Health & safety" | "Business";
}

export const navItems: NavItem[] = [
  { label: "Dashboard", to: "/", icon: LayoutDashboard, module: "dashboard", group: "Overview" },
  { label: "Farms", to: "/farms", icon: Building2, module: "farms", group: "Overview" },
  { label: "Poultry Houses", to: "/houses", icon: Boxes, module: "houses", group: "Overview" },
  { label: "Flocks", to: "/flocks", icon: Bird, module: "flocks", group: "Overview" },

  { label: "Feed", to: "/feed", icon: Wheat, module: "feed", group: "Operations" },
  { label: "Water", to: "/water", icon: Droplets, module: "water", group: "Operations" },
  { label: "Egg Production", to: "/eggs", icon: Egg, module: "eggs", group: "Operations" },
  { label: "Environment", to: "/environment", icon: Gauge, module: "environment", group: "Operations" },
  { label: "AI Camera", to: "/camera", icon: Camera, module: "camera", group: "Operations" },

  { label: "Health", to: "/health", icon: HeartPulse, module: "health", group: "Health & safety" },
  { label: "Vaccination", to: "/vaccination", icon: Syringe, module: "vaccination", group: "Health & safety" },
  { label: "Biosecurity", to: "/biosecurity", icon: ShieldCheck, module: "biosecurity", group: "Health & safety" },
  { label: "Alerts", to: "/alerts", icon: Bell, module: "alerts", group: "Health & safety" },

  { label: "Inventory", to: "/inventory", icon: ClipboardCheck, module: "inventory", group: "Business" },
  { label: "Finance", to: "/finance", icon: Wallet, module: "finance", group: "Business" },
  { label: "Staff", to: "/staff", icon: Users, module: "staff", group: "Business" },
  { label: "Tasks", to: "/tasks", icon: ListChecks, module: "tasks", group: "Business" },
  { label: "Reports", to: "/reports", icon: FileBarChart, module: "reports", group: "Business" },
  { label: "Settings", to: "/settings", icon: Settings, module: "settings", group: "Business" },
];

export const navGroups: NavItem["group"][] = ["Overview", "Operations", "Health & safety", "Business"];
