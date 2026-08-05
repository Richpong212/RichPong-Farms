/**
 * In-memory app store for RG Farm.
 *
 * All state lives in React and is seeded from the mock data layer. Every mutator
 * is deliberately shaped like a future API call (`createFarm`, `updateAlert`, …)
 * so swapping `mock/data` for a real client is a change in this file only.
 */
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import * as mock from "./data";
import type {
  AlertCategory,
  AlertConfig,
  AlertRule,
  AlertSeverity,
  AlertStatus,
  BiosecurityCheck,
  Detection,
  Farm,
  FarmAlert,
  FarmTask,
  FeedItem,
  FeedTransition,
  Flock,
  FootbathLog,
  HealthObservation,
  House,
  ID,
  InventoryItem,
  FinanceEntry,
  ModuleKey,
  Staff,
  StaffRole,
  TaskStatus,
  Vaccination,
  VisitorLog,
  WaterRecord,
  EnvironmentReading,
} from "./types";

const uid = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
const now = () => `${mock.TODAY} ${new Date().toTimeString().slice(0, 5)}`;

export interface FarmFilters {
  farmId: ID;
  houseId: ID | "all";
  flockId: ID | "all";
  range: "7d" | "30d" | "90d";
}

interface StoreValue {
  user: typeof mock.currentUser;
  role: StaffRole;
  setRole: (role: StaffRole) => void;
  can: (module: ModuleKey) => boolean;
  canEdit: boolean;

  farms: Farm[];
  activeFarmId: ID;
  activeFarm: Farm;
  setActiveFarmId: (id: ID) => void;
  createFarm: (farm: Omit<Farm, "id" | "createdAt">) => Farm;
  updateFarm: (id: ID, patch: Partial<Farm>) => void;

  houses: House[];
  createHouse: (house: Omit<House, "id">) => void;
  updateHouse: (id: ID, patch: Partial<House>) => void;
  deleteHouse: (id: ID) => void;

  flocks: Flock[];
  createFlock: (flock: Omit<Flock, "id">) => void;
  updateFlock: (id: ID, patch: Partial<Flock>) => void;

  feedItems: FeedItem[];
  updateFeedItem: (id: ID, patch: Partial<FeedItem>) => void;
  createFeedItem: (item: Omit<FeedItem, "id">) => void;
  feedTransitions: FeedTransition[];
  updateTransition: (id: ID, patch: Partial<FeedTransition>) => void;

  waterRecords: WaterRecord[];
  updateWaterRecord: (id: ID, patch: Partial<WaterRecord>) => void;

  eggRecords: typeof mock.eggRecords;
  addEggRecord: (rec: Omit<(typeof mock.eggRecords)[number], "id">) => void;

  healthObservations: HealthObservation[];
  addHealthObservation: (obs: Omit<HealthObservation, "id">) => void;

  vaccinations: Vaccination[];
  updateVaccination: (id: ID, patch: Partial<Vaccination>) => void;
  createVaccination: (v: Omit<Vaccination, "id">) => void;

  biosecurity: BiosecurityCheck[];
  toggleBiosecurity: (id: ID) => void;
  visitorLogs: VisitorLog[];
  addVisitorLog: (v: Omit<VisitorLog, "id">) => void;
  footbathLogs: FootbathLog[];
  addFootbathLog: (v: Omit<FootbathLog, "id">) => void;

  alerts: FarmAlert[];
  createAlert: (a: Partial<FarmAlert> & { title: string; category: AlertCategory }) => void;
  updateAlertStatus: (id: ID, status: AlertStatus, by?: string) => void;
  assignAlert: (id: ID, staffId: ID) => void;
  addAlertNote: (id: ID, note: string) => void;

  alertRules: AlertRule[];
  createAlertRule: (r: Omit<AlertRule, "id">) => void;
  updateAlertRule: (id: ID, patch: Partial<AlertRule>) => void;
  deleteAlertRule: (id: ID) => void;
  alertConfig: AlertConfig;
  updateAlertConfig: (patch: Partial<AlertConfig>) => void;

  tasks: FarmTask[];
  createTask: (t: Omit<FarmTask, "id">) => void;
  updateTask: (id: ID, patch: Partial<FarmTask>) => void;
  setTaskStatus: (id: ID, status: TaskStatus) => void;
  toggleChecklistItem: (taskId: ID, itemId: ID) => void;

  cameraZones: typeof mock.cameraZones;
  detections: Detection[];
  markDetectionHandled: (id: ID) => void;

  environment: EnvironmentReading[];
  updateEnvironment: (id: ID, patch: Partial<EnvironmentReading>) => void;

  inventory: InventoryItem[];
  createInventoryItem: (item: Omit<InventoryItem, "id">) => void;
  updateInventoryItem: (id: ID, patch: Partial<InventoryItem>) => void;
  deleteInventoryItem: (id: ID) => void;

  finance: FinanceEntry[];
  createFinanceEntry: (e: Omit<FinanceEntry, "id">) => void;

  staff: Staff[];
  inviteStaff: (s: Omit<Staff, "id">) => void;
  updateStaff: (id: ID, patch: Partial<Staff>) => void;
  removeStaff: (id: ID) => void;

  filters: FarmFilters;
  setFilters: (patch: Partial<FarmFilters>) => void;

  series: typeof mock.series;
  staffName: (id?: ID) => string;
  houseName: (id?: ID) => string;
  flockName: (id?: ID) => string;
  farmName: (id?: ID) => string;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<StaffRole>("Farm Owner");
  const [farms, setFarms] = useState<Farm[]>(mock.farms);
  const [activeFarmId, setActiveFarmId] = useState<ID>("farm-1");
  const [houses, setHouses] = useState<House[]>(mock.houses);
  const [flocks, setFlocks] = useState<Flock[]>(mock.flocks);
  const [feedItems, setFeedItems] = useState<FeedItem[]>(mock.feedItems);
  const [feedTransitions, setFeedTransitions] = useState<FeedTransition[]>(mock.feedTransitions);
  const [waterRecords, setWaterRecords] = useState<WaterRecord[]>(mock.waterRecords);
  const [eggRecords, setEggRecords] = useState(mock.eggRecords);
  const [healthObservations, setHealthObservations] = useState<HealthObservation[]>(mock.healthObservations);
  const [vaccinations, setVaccinations] = useState<Vaccination[]>(mock.vaccinations);
  const [biosecurity, setBiosecurity] = useState<BiosecurityCheck[]>(mock.biosecurityChecklist);
  const [visitorLogs, setVisitorLogs] = useState<VisitorLog[]>(mock.visitorLogs);
  const [footbathLogs, setFootbathLogs] = useState<FootbathLog[]>(mock.footbathLogs);
  const [alerts, setAlerts] = useState<FarmAlert[]>(mock.alerts);
  const [alertRules, setAlertRules] = useState<AlertRule[]>(mock.alertRules);
  const [alertConfigs, setAlertConfigs] = useState<AlertConfig[]>(mock.alertConfigs);
  const [tasks, setTasks] = useState<FarmTask[]>(mock.tasks);
  const [detections, setDetections] = useState<Detection[]>(mock.detections);
  const [environment, setEnvironment] = useState<EnvironmentReading[]>(mock.environmentReadings);
  const [inventory, setInventory] = useState<InventoryItem[]>(mock.inventory);
  const [finance, setFinance] = useState<FinanceEntry[]>(mock.financeEntries);
  const [staff, setStaff] = useState<Staff[]>(mock.staff);
  const [filters, setFiltersState] = useState<FarmFilters>({
    farmId: "farm-1",
    houseId: "all",
    flockId: "all",
    range: "7d",
  });

  const setFilters = useCallback((patch: Partial<FarmFilters>) => {
    setFiltersState((prev) => ({ ...prev, ...patch }));
  }, []);

  const switchFarm = useCallback((id: ID) => {
    setActiveFarmId(id);
    setFiltersState((prev) => ({ ...prev, farmId: id, houseId: "all", flockId: "all" }));
  }, []);

  const activeFarm = farms.find((f) => f.id === activeFarmId) ?? farms[0];
  const perms = mock.rolePermissions[role];

  const value = useMemo<StoreValue>(() => {
    const staffName = (id?: ID) => staff.find((s) => s.id === id)?.name ?? "Unassigned";
    const houseName = (id?: ID) => houses.find((h) => h.id === id)?.name ?? "All houses";
    const flockName = (id?: ID) => flocks.find((f) => f.id === id)?.name ?? "All flocks";
    const farmName = (id?: ID) => farms.find((f) => f.id === id)?.name ?? "—";

    return {
      user: mock.currentUser,
      role,
      setRole,
      can: (module: ModuleKey) => perms.modules === "all" || perms.modules.includes(module),
      canEdit: perms.canEdit,

      farms,
      activeFarmId,
      activeFarm,
      setActiveFarmId: switchFarm,
      createFarm: (farm) => {
        const created: Farm = { ...farm, id: uid("farm"), createdAt: mock.TODAY };
        setFarms((prev) => [...prev, created]);
        return created;
      },
      updateFarm: (id, patch) => setFarms((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f))),

      houses,
      createHouse: (house) => setHouses((prev) => [...prev, { ...house, id: uid("house") }]),
      updateHouse: (id, patch) => setHouses((prev) => prev.map((h) => (h.id === id ? { ...h, ...patch } : h))),
      deleteHouse: (id) => setHouses((prev) => prev.filter((h) => h.id !== id)),

      flocks,
      createFlock: (flock) => setFlocks((prev) => [...prev, { ...flock, id: uid("flock") }]),
      updateFlock: (id, patch) => setFlocks((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f))),

      feedItems,
      createFeedItem: (item) => setFeedItems((prev) => [...prev, { ...item, id: uid("feed") }]),
      updateFeedItem: (id, patch) => setFeedItems((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f))),
      feedTransitions,
      updateTransition: (id, patch) =>
        setFeedTransitions((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t))),

      waterRecords,
      updateWaterRecord: (id, patch) =>
        setWaterRecords((prev) => prev.map((w) => (w.id === id ? { ...w, ...patch } : w))),

      eggRecords,
      addEggRecord: (rec) => setEggRecords((prev) => [...prev, { ...rec, id: uid("egg") }]),

      healthObservations,
      addHealthObservation: (obs) =>
        setHealthObservations((prev) => [{ ...obs, id: uid("ho") }, ...prev]),

      vaccinations,
      updateVaccination: (id, patch) =>
        setVaccinations((prev) => prev.map((v) => (v.id === id ? { ...v, ...patch } : v))),
      createVaccination: (v) => setVaccinations((prev) => [...prev, { ...v, id: uid("vac") }]),

      biosecurity,
      toggleBiosecurity: (id) =>
        setBiosecurity((prev) => prev.map((c) => (c.id === id ? { ...c, done: !c.done } : c))),
      visitorLogs,
      addVisitorLog: (v) => setVisitorLogs((prev) => [{ ...v, id: uid("vl") }, ...prev]),
      footbathLogs,
      addFootbathLog: (v) => setFootbathLogs((prev) => [{ ...v, id: uid("fb") }, ...prev]),

      alerts,
      createAlert: (a) =>
        setAlerts((prev) => [
          {
            id: uid("al"),
            farmId: a.farmId ?? activeFarmId,
            houseId: a.houseId,
            flockId: a.flockId,
            title: a.title,
            description: a.description ?? "",
            severity: a.severity ?? ("Medium" as AlertSeverity),
            category: a.category,
            createdAt: now(),
            status: "New",
            recommendedAction: a.recommendedAction ?? "Review and assign a staff member.",
            notes: [],
            timeline: [{ at: now(), text: "Alert created" }],
          },
          ...prev,
        ]),
      updateAlertStatus: (id, status, by) =>
        setAlerts((prev) =>
          prev.map((a) =>
            a.id === id
              ? {
                  ...a,
                  status,
                  timeline: [...a.timeline, { at: now(), text: `${status}${by ? ` by ${by}` : ""}` }],
                }
              : a,
          ),
        ),
      assignAlert: (id, staffId) =>
        setAlerts((prev) =>
          prev.map((a) =>
            a.id === id
              ? {
                  ...a,
                  assignedTo: staffId,
                  status: a.status === "New" ? "Assigned" : a.status,
                  timeline: [...a.timeline, { at: now(), text: `Assigned to ${staffName(staffId)}` }],
                }
              : a,
          ),
        ),
      addAlertNote: (id, note) =>
        setAlerts((prev) =>
          prev.map((a) =>
            a.id === id
              ? { ...a, notes: [...a.notes, note], timeline: [...a.timeline, { at: now(), text: "Note added" }] }
              : a,
          ),
        ),

      alertRules,
      createAlertRule: (r) => setAlertRules((prev) => [...prev, { ...r, id: uid("ar") }]),
      updateAlertRule: (id, patch) =>
        setAlertRules((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r))),
      deleteAlertRule: (id) => setAlertRules((prev) => prev.filter((r) => r.id !== id)),
      alertConfig: alertConfigs.find((c) => c.farmId === activeFarmId) ?? alertConfigs[0],
      updateAlertConfig: (patch) =>
        setAlertConfigs((prev) => prev.map((c) => (c.farmId === activeFarmId ? { ...c, ...patch } : c))),

      tasks,
      createTask: (t) => setTasks((prev) => [{ ...t, id: uid("task") }, ...prev]),
      updateTask: (id, patch) => setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t))),
      setTaskStatus: (id, status) =>
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t))),
      toggleChecklistItem: (taskId, itemId) =>
        setTasks((prev) =>
          prev.map((t) =>
            t.id === taskId
              ? {
                  ...t,
                  checklist: t.checklist.map((c) => (c.id === itemId ? { ...c, done: !c.done } : c)),
                }
              : t,
          ),
        ),

      cameraZones: mock.cameraZones,
      detections,
      markDetectionHandled: (id) =>
        setDetections((prev) => prev.map((d) => (d.id === id ? { ...d, handled: true } : d))),

      environment,
      updateEnvironment: (id, patch) =>
        setEnvironment((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e))),

      inventory,
      createInventoryItem: (item) => setInventory((prev) => [...prev, { ...item, id: uid("inv") }]),
      updateInventoryItem: (id, patch) =>
        setInventory((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i))),
      deleteInventoryItem: (id) => setInventory((prev) => prev.filter((i) => i.id !== id)),

      finance,
      createFinanceEntry: (e) => setFinance((prev) => [{ ...e, id: uid("fin") }, ...prev]),

      staff,
      inviteStaff: (s) => setStaff((prev) => [...prev, { ...s, id: uid("staff") }]),
      updateStaff: (id, patch) => setStaff((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s))),
      removeStaff: (id) => setStaff((prev) => prev.filter((s) => s.id !== id)),

      filters,
      setFilters,
      series: mock.series,
      staffName,
      houseName,
      flockName,
      farmName,
    };
  }, [
    role,
    perms,
    farms,
    activeFarm,
    activeFarmId,
    houses,
    flocks,
    feedItems,
    feedTransitions,
    waterRecords,
    eggRecords,
    healthObservations,
    vaccinations,
    biosecurity,
    visitorLogs,
    footbathLogs,
    alerts,
    alertRules,
    alertConfigs,
    tasks,
    detections,
    environment,
    inventory,
    finance,
    staff,
    filters,
    setFilters,
    switchFarm,
  ]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}

/** Scoped selectors for the active farm + dashboard filters. */
export function useFarmScope() {
  const s = useStore();
  const { activeFarmId, filters } = s;

  const houses = s.houses.filter((h) => h.farmId === activeFarmId);
  const flocks = s.flocks.filter(
    (f) =>
      f.farmId === activeFarmId &&
      (filters.houseId === "all" || f.houseId === filters.houseId) &&
      (filters.flockId === "all" || f.id === filters.flockId),
  );
  const matchScope = (x: { farmId: string; houseId?: string; flockId?: string }) =>
    x.farmId === activeFarmId &&
    (filters.houseId === "all" || !x.houseId || x.houseId === filters.houseId) &&
    (filters.flockId === "all" || !x.flockId || x.flockId === filters.flockId);

  return {
    houses,
    flocks,
    allFlocks: s.flocks.filter((f) => f.farmId === activeFarmId),
    alerts: s.alerts.filter(matchScope),
    tasks: s.tasks.filter(matchScope),
    feedItems: s.feedItems.filter((f) => f.farmId === activeFarmId),
    waterRecords: s.waterRecords.filter(matchScope),
    eggRecords: s.eggRecords.filter((e) => e.farmId === activeFarmId),
    vaccinations: s.vaccinations.filter(matchScope),
    healthObservations: s.healthObservations.filter(matchScope),
    inventory: s.inventory.filter((i) => i.farmId === activeFarmId),
    finance: s.finance.filter((f) => f.farmId === activeFarmId),
    staff: s.staff.filter((st) => st.farmId === activeFarmId),
    environment: s.environment.filter((e) => e.farmId === activeFarmId),
    cameraZones: s.cameraZones.filter((c) => c.farmId === activeFarmId),
    detections: s.detections.filter((d) => d.farmId === activeFarmId),
    visitorLogs: s.visitorLogs.filter((v) => v.farmId === activeFarmId),
    footbathLogs: s.footbathLogs.filter((v) => v.farmId === activeFarmId),
    feedTransitions: s.feedTransitions.filter((t) => t.farmId === activeFarmId),
    alertRules: s.alertRules.filter((r) => r.farmId === activeFarmId),
  };
}
