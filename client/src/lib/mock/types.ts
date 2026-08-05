/**
 * RG Farm — frontend domain models.
 *
 * These types describe the shape of every entity the UI renders. The mock data
 * layer (`./data.ts`) and the in-memory store (`./store.tsx`) are the only
 * places that produce them, so a real API client can replace those two files
 * without touching any component.
 */

export type ID = string;

export type StaffRole =
  | "Farm Owner"
  | "Farm Manager"
  | "Supervisor"
  | "Farm Worker"
  | "Veterinarian"
  | "Accountant"
  | "Viewer";

export type ModuleKey =
  | "dashboard"
  | "farms"
  | "houses"
  | "flocks"
  | "feed"
  | "water"
  | "eggs"
  | "health"
  | "vaccination"
  | "biosecurity"
  | "alerts"
  | "camera"
  | "environment"
  | "inventory"
  | "finance"
  | "staff"
  | "tasks"
  | "reports"
  | "settings";

export type Permission = "view" | "edit" | "manage";

export interface User {
  id: ID;
  name: string;
  email: string;
  phone: string;
  role: StaffRole;
  avatarInitials: string;
  farmIds: ID[];
}

export type FarmStatus = "Active" | "Setup" | "Paused";

export interface Farm {
  id: ID;
  name: string;
  location: string;
  owner: string;
  type: string;
  status: FarmStatus;
  createdAt: string;
  notes?: string;
}

export type StatusLevel = "good" | "warning" | "critical" | "info";

export interface House {
  id: ID;
  farmId: ID;
  name: string;
  capacity: number;
  birdCount: number;
  activeFlockId?: ID;
  temperature: number;
  humidity: number;
  ventilation: StatusLevel;
  water: StatusLevel;
  feed: StatusLevel;
  biosecurity: StatusLevel;
}

export type FlockPurpose = "Layers" | "Broilers" | "Breeders" | "Pullets" | "Cockerels";
export type FlockStatus = "Brooding" | "Growing" | "Laying" | "Finishing" | "Retired";
export type FeedStage = "Starter feed" | "Grower feed" | "Layer feed" | "Finisher feed";

export interface Flock {
  id: ID;
  farmId: ID;
  houseId: ID;
  name: string;
  breed: string;
  arrivalDate: string;
  ageWeeks: number;
  initialBirds: number;
  birdsAlive: number;
  mortality: number;
  feedStage: FeedStage;
  expectedLayingDate: string;
  purpose: FlockPurpose;
  status: FlockStatus;
  notes?: string;
}

export interface FeedItem {
  id: ID;
  farmId: ID;
  flockId?: ID;
  type: string;
  bags: number;
  bagWeightKg: number;
  dailyConsumptionKg: number;
  averageConsumptionKg: number;
  supplier: string;
  costPerBag: number;
  lastPurchase: string;
  nextPurchase: string;
  minimumBags: number;
}

export interface FeedTransition {
  id: ID;
  farmId: ID;
  flockId: ID;
  current: FeedStage;
  next: FeedStage;
  recommendedDate: string;
  status: "Planned" | "In progress" | "Completed";
  plan: { day: number; currentPct: number; newPct: number }[];
  notes?: string;
}

export interface WaterRecord {
  id: ID;
  farmId: ID;
  houseId: ID;
  flockId?: ID;
  consumedTodayL: number;
  averageDailyL: number;
  tankLevelPct: number;
  source: string;
  lastCleaning: string;
  nextCleaning: string;
  medication?: string;
  drinkerStatus: StatusLevel;
  leakSuspected: boolean;
  qualityNotes: string;
}

export interface EggRecord {
  id: ID;
  farmId: ID;
  flockId: ID;
  date: string;
  total: number;
  good: number;
  broken: number;
  dirty: number;
  small: number;
  medium: number;
  large: number;
  productionPct: number;
  avgWeightG: number;
  soldCrates: number;
  revenue: number;
}

export type HealthSign =
  | "Coughing"
  | "Sneezing"
  | "Diarrhoea"
  | "Lameness"
  | "Poor appetite"
  | "Low water intake"
  | "Unusual noise"
  | "Weak birds"
  | "Isolated birds"
  | "Feather loss"
  | "Eye or nose discharge"
  | "Sudden mortality"
  | "Reduced egg production";

export interface HealthObservation {
  id: ID;
  farmId: ID;
  houseId: ID;
  flockId: ID;
  date: string;
  signs: HealthSign[];
  affectedBirds: number;
  notes: string;
  staffId: ID;
  vetContacted: boolean;
  imagePlaceholder: boolean;
  severity: "Low" | "Medium" | "High";
}

export interface Vaccination {
  id: ID;
  farmId: ID;
  houseId: ID;
  flockId: ID;
  vaccine: string;
  disease: string;
  recommendedAge: string;
  scheduledDate: string;
  status: "Completed" | "Scheduled" | "Overdue";
  dosage: string;
  method: string;
  staffId: ID;
  notes?: string;
}

export interface BiosecurityCheck {
  id: ID;
  label: string;
  done: boolean;
}

export interface VisitorLog {
  id: ID;
  farmId: ID;
  name: string;
  phone: string;
  houseId?: ID;
  reason: string;
  arrival: string;
  departure?: string;
  lastFarmVisited: string;
  declaration: boolean;
  disinfected: boolean;
  staffId: ID;
}

export interface FootbathLog {
  id: ID;
  farmId: ID;
  entrance: string;
  date: string;
  time: string;
  chemical: string;
  dilution: string;
  staffId: ID;
  condition: "Clean" | "Dirty" | "Needs replacement";
  replacementTime: string;
}

export type AlertSeverity = "Critical" | "High" | "Medium" | "Low" | "Information";
export type AlertStatus =
  | "New"
  | "Acknowledged"
  | "Assigned"
  | "In progress"
  | "Resolved"
  | "Dismissed";
export type AlertCategory =
  | "Feed"
  | "Water"
  | "Temperature"
  | "Humidity"
  | "Mortality"
  | "Bird health"
  | "Vaccination"
  | "Biosecurity"
  | "Inventory"
  | "Egg production"
  | "Equipment"
  | "Finance"
  | "Staff tasks"
  | "AI camera"
  | "Environment";

export interface AlertEvent {
  at: string;
  text: string;
}

export interface FarmAlert {
  id: ID;
  farmId: ID;
  houseId?: ID;
  flockId?: ID;
  title: string;
  description: string;
  severity: AlertSeverity;
  category: AlertCategory;
  createdAt: string;
  status: AlertStatus;
  assignedTo?: ID;
  recommendedAction: string;
  notes: string[];
  timeline: AlertEvent[];
}

export interface AlertRule {
  id: ID;
  farmId: ID;
  name: string;
  category: AlertCategory;
  metric: string;
  operator: "above" | "below" | "outside range" | "overdue" | "incomplete";
  value: string;
  severity: AlertSeverity;
  enabled: boolean;
}

export interface AlertConfig {
  farmId: ID;
  categories: AlertCategory[];
  minimumSeverity: AlertSeverity;
  recipients: ID[];
  quietHours: { from: string; to: string; enabled: boolean };
  immediate: boolean;
  dailySummary: boolean;
  weeklyReport: boolean;
  escalationMinutes: number;
  emergencyContact: string;
  defaultAssignee: ID;
  channels: Record<"In-app" | "Email" | "SMS" | "WhatsApp" | "Push notification", boolean>;
  thresholds: { tempMin: number; tempMax: number; humidityMin: number; humidityMax: number; feedBagsMin: number; mortalityPct: number };
}

export type TaskStatus = "Not started" | "In progress" | "Completed" | "Overdue" | "Cancelled";

export interface FarmTask {
  id: ID;
  farmId: ID;
  houseId?: ID;
  flockId?: ID;
  title: string;
  description: string;
  assignedTo: ID;
  dueDate: string;
  dueTime: string;
  priority: "Low" | "Medium" | "High";
  status: TaskStatus;
  recurrence: "None" | "Daily" | "Weekly" | "Monthly";
  checklist: { id: ID; label: string; done: boolean }[];
  notes?: string;
}

export interface CameraZone {
  id: ID;
  farmId: ID;
  name: string;
  online: boolean;
  lastFrame: string;
}

export interface Detection {
  id: ID;
  farmId: ID;
  zoneId: ID;
  type: string;
  confidence: number;
  at: string;
  handled: boolean;
}

export interface EnvironmentReading {
  id: ID;
  farmId: ID;
  houseId: ID;
  temperature: number;
  humidity: number;
  ammoniaPpm: number;
  co2Ppm: number;
  lightLux: number;
  ventilation: StatusLevel;
  outdoor: string;
  waterTempC: number;
  thresholds: { tempMin: number; tempMax: number; humidityMin: number; humidityMax: number; ammoniaMax: number; co2Max: number };
}

export type InventoryCategory =
  | "Feed"
  | "Vaccines"
  | "Medicine"
  | "Disinfectants"
  | "Supplements"
  | "Cleaning supplies"
  | "Farm equipment"
  | "Egg trays"
  | "Packaging"
  | "Protective clothing";

export interface InventoryItem {
  id: ID;
  farmId: ID;
  name: string;
  category: InventoryCategory;
  quantity: number;
  unit: string;
  minimum: number;
  supplier: string;
  cost: number;
  expiry?: string;
  location: string;
}

export type FinanceKind = "expense" | "revenue";

export interface FinanceEntry {
  id: ID;
  farmId: ID;
  kind: FinanceKind;
  category: string;
  amount: number;
  date: string;
  reference: string;
  party: string;
  status: "Paid" | "Pending";
}

export interface Staff {
  id: ID;
  farmId: ID;
  name: string;
  role: StaffRole;
  phone: string;
  email: string;
  houseId?: ID;
  shift: "Morning" | "Afternoon" | "Night";
  attendance: "Present" | "Absent" | "Leave";
  emergencyContact: string;
  status: "Active" | "Invited" | "Inactive";
}

export interface SeriesPoint {
  label: string;
  [key: string]: string | number;
}
