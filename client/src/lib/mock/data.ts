/**
 * Mock data layer for RG Farm.
 *
 * Every array below mimics one API collection. Replace the exports here with
 * fetch calls (or feed them from a real API into the store) when the backend is
 * ready — components never import raw arrays, they read from `store.tsx`.
 */
import type {
  AlertConfig,
  AlertRule,
  BiosecurityCheck,
  CameraZone,
  Detection,
  EggRecord,
  EnvironmentReading,
  Farm,
  FarmAlert,
  FarmTask,
  FeedItem,
  FeedTransition,
  FinanceEntry,
  Flock,
  FootbathLog,
  HealthObservation,
  House,
  InventoryItem,
  ModuleKey,
  SeriesPoint,
  Staff,
  StaffRole,
  User,
  Vaccination,
  VisitorLog,
  WaterRecord,
} from "./types";

const today = "2026-07-25";
const day = (offset: number) => {
  const d = new Date("2026-07-25T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
};

export const farms: Farm[] = [
  {
    id: "farm-1",
    name: "RG Farm – Kumasi",
    location: "Kumasi, Ashanti Region",
    owner: "Richard Gyamfi",
    type: "Layers & Pullets",
    status: "Active",
    createdAt: "2025-11-02",
    notes: "Main production site with brooder and layer houses.",
  },
  {
    id: "farm-2",
    name: "Green Layers Farm – Accra",
    location: "Amasaman, Greater Accra",
    owner: "Richard Gyamfi",
    type: "Layers",
    status: "Active",
    createdAt: "2024-08-19",
  },
  {
    id: "farm-3",
    name: "Sunrise Poultry – Takoradi",
    location: "Apowa, Western Region",
    owner: "Richard Gyamfi",
    type: "Broilers",
    status: "Setup",
    createdAt: "2026-05-30",
  },
];

export const currentUser: User = {
  id: "user-1",
  name: "Richard Gyamfi",
  email: "richard@rgfarm.com",
  phone: "+233 24 118 4460",
  role: "Farm Owner",
  avatarInitials: "RG",
  farmIds: ["farm-1", "farm-2", "farm-3"],
};

export const houses: House[] = [
  { id: "house-1", farmId: "farm-1", name: "House 1", capacity: 400, birdCount: 296, activeFlockId: "flock-1", temperature: 30, humidity: 67, ventilation: "good", water: "good", feed: "warning", biosecurity: "good" },
  { id: "house-2", farmId: "farm-1", name: "House 2", capacity: 500, birdCount: 470, activeFlockId: "flock-2", temperature: 27, humidity: 61, ventilation: "good", water: "good", feed: "good", biosecurity: "warning" },
  { id: "house-3", farmId: "farm-1", name: "Brooder House", capacity: 600, birdCount: 0, temperature: 33, humidity: 58, ventilation: "warning", water: "good", feed: "good", biosecurity: "good" },
  { id: "house-4", farmId: "farm-1", name: "Layer House", capacity: 800, birdCount: 742, activeFlockId: "flock-3", temperature: 26, humidity: 64, ventilation: "good", water: "warning", feed: "good", biosecurity: "good" },
  { id: "house-5", farmId: "farm-1", name: "Isolation House", capacity: 60, birdCount: 6, temperature: 29, humidity: 70, ventilation: "good", water: "good", feed: "good", biosecurity: "critical" },
  { id: "house-6", farmId: "farm-2", name: "House A", capacity: 1200, birdCount: 1104, activeFlockId: "flock-4", temperature: 28, humidity: 63, ventilation: "good", water: "good", feed: "good", biosecurity: "good" },
  { id: "house-7", farmId: "farm-2", name: "House B", capacity: 1200, birdCount: 980, activeFlockId: "flock-5", temperature: 29, humidity: 66, ventilation: "warning", water: "good", feed: "warning", biosecurity: "good" },
  { id: "house-8", farmId: "farm-3", name: "Broiler Shed 1", capacity: 2000, birdCount: 0, temperature: 31, humidity: 59, ventilation: "good", water: "good", feed: "good", biosecurity: "good" },
];

export const flocks: Flock[] = [
  { id: "flock-1", farmId: "farm-1", houseId: "house-1", name: "Layer Batch 001", breed: "ISA Brown", arrivalDate: "2026-07-04", ageWeeks: 3, initialBirds: 300, birdsAlive: 296, mortality: 4, feedStage: "Starter feed", expectedLayingDate: "2026-11-28", purpose: "Layers", status: "Brooding", notes: "Chicks arrived healthy, brooding temperature stepping down weekly." },
  { id: "flock-2", farmId: "farm-1", houseId: "house-2", name: "Pullet Batch 014", breed: "Lohmann Brown", arrivalDate: "2026-03-15", ageWeeks: 19, initialBirds: 500, birdsAlive: 470, mortality: 30, feedStage: "Grower feed", expectedLayingDate: "2026-08-08", purpose: "Pullets", status: "Growing" },
  { id: "flock-3", farmId: "farm-1", houseId: "house-4", name: "Layer Batch 009", breed: "ISA Brown", arrivalDate: "2025-06-10", ageWeeks: 58, initialBirds: 800, birdsAlive: 742, mortality: 58, feedStage: "Layer feed", expectedLayingDate: "2025-11-01", purpose: "Layers", status: "Laying" },
  { id: "flock-4", farmId: "farm-2", houseId: "house-6", name: "Accra Layers 02", breed: "Hy-Line Brown", arrivalDate: "2025-09-01", ageWeeks: 47, initialBirds: 1200, birdsAlive: 1104, mortality: 96, feedStage: "Layer feed", expectedLayingDate: "2026-02-10", purpose: "Layers", status: "Laying" },
  { id: "flock-5", farmId: "farm-2", houseId: "house-7", name: "Accra Breeders 01", breed: "Sasso", arrivalDate: "2026-01-12", ageWeeks: 28, initialBirds: 1000, birdsAlive: 980, mortality: 20, feedStage: "Layer feed", expectedLayingDate: "2026-06-20", purpose: "Breeders", status: "Laying" },
  { id: "flock-6", farmId: "farm-1", houseId: "house-2", name: "Broiler Batch 007", breed: "Cobb 500", arrivalDate: "2026-01-05", ageWeeks: 0, initialBirds: 600, birdsAlive: 0, mortality: 22, feedStage: "Finisher feed", expectedLayingDate: "—", purpose: "Broilers", status: "Retired" },
];

export const staff: Staff[] = [
  { id: "staff-1", farmId: "farm-1", name: "Richard Gyamfi", role: "Farm Owner", phone: "+233 24 118 4460", email: "richard@rgfarm.com", shift: "Morning", attendance: "Present", emergencyContact: "+233 20 555 0111", status: "Active" },
  { id: "staff-2", farmId: "farm-1", name: "Ama Boateng", role: "Farm Manager", phone: "+233 20 447 9912", email: "ama@rgfarm.com", houseId: "house-1", shift: "Morning", attendance: "Present", emergencyContact: "+233 24 300 8871", status: "Active" },
  { id: "staff-3", farmId: "farm-1", name: "Kwesi Mensah", role: "Supervisor", phone: "+233 55 908 1122", email: "kwesi@rgfarm.com", houseId: "house-2", shift: "Afternoon", attendance: "Present", emergencyContact: "+233 27 771 4400", status: "Active" },
  { id: "staff-4", farmId: "farm-1", name: "Yaw Owusu", role: "Farm Worker", phone: "+233 26 118 5533", email: "yaw@rgfarm.com", houseId: "house-4", shift: "Morning", attendance: "Absent", emergencyContact: "+233 24 991 2020", status: "Active" },
  { id: "staff-5", farmId: "farm-1", name: "Dr. Efua Danso", role: "Veterinarian", phone: "+233 50 220 7788", email: "efua.vet@rgfarm.com", shift: "Morning", attendance: "Leave", emergencyContact: "+233 24 118 4460", status: "Active" },
  { id: "staff-6", farmId: "farm-1", name: "Nana Adjei", role: "Accountant", phone: "+233 54 660 3311", email: "nana@rgfarm.com", shift: "Afternoon", attendance: "Present", emergencyContact: "+233 20 447 9912", status: "Active" },
  { id: "staff-7", farmId: "farm-1", name: "Selina Antwi", role: "Viewer", phone: "+233 59 220 1100", email: "selina@rgfarm.com", shift: "Night", attendance: "Present", emergencyContact: "+233 24 118 4460", status: "Invited" },
  { id: "staff-8", farmId: "farm-2", name: "Kofi Asare", role: "Farm Manager", phone: "+233 24 991 7744", email: "kofi@greenlayers.com", houseId: "house-6", shift: "Morning", attendance: "Present", emergencyContact: "+233 20 100 4455", status: "Active" },
  { id: "staff-9", farmId: "farm-2", name: "Abena Frimpong", role: "Farm Worker", phone: "+233 27 554 6677", email: "abena@greenlayers.com", houseId: "house-7", shift: "Night", attendance: "Present", emergencyContact: "+233 24 991 7744", status: "Active" },
  { id: "staff-10", farmId: "farm-3", name: "Joseph Tetteh", role: "Supervisor", phone: "+233 24 776 5500", email: "joseph@sunrise.com", shift: "Morning", attendance: "Present", emergencyContact: "+233 20 665 1122", status: "Active" },
];

export const feedItems: FeedItem[] = [
  { id: "feed-1", farmId: "farm-1", flockId: "flock-1", type: "Starter feed", bags: 18, bagWeightKg: 50, dailyConsumptionKg: 19.5, averageConsumptionKg: 18.2, supplier: "Ashanti Feeds Ltd", costPerBag: 34, lastPurchase: "2026-07-12", nextPurchase: "2026-08-02", minimumBags: 20 },
  { id: "feed-2", farmId: "farm-1", flockId: "flock-2", type: "Grower feed", bags: 42, bagWeightKg: 50, dailyConsumptionKg: 41.5, averageConsumptionKg: 40.8, supplier: "Ashanti Feeds Ltd", costPerBag: 31, lastPurchase: "2026-07-18", nextPurchase: "2026-08-06", minimumBags: 25 },
  { id: "feed-3", farmId: "farm-1", flockId: "flock-3", type: "Layer feed", bags: 64, bagWeightKg: 50, dailyConsumptionKg: 86.4, averageConsumptionKg: 85.1, supplier: "Kumasi Agro Mills", costPerBag: 29, lastPurchase: "2026-07-20", nextPurchase: "2026-07-30", minimumBags: 40 },
  { id: "feed-4", farmId: "farm-1", type: "Finisher feed", bags: 6, bagWeightKg: 50, dailyConsumptionKg: 0, averageConsumptionKg: 52, supplier: "Kumasi Agro Mills", costPerBag: 30, lastPurchase: "2026-05-02", nextPurchase: "—", minimumBags: 10 },
  { id: "feed-5", farmId: "farm-1", type: "Supplements", bags: 9, bagWeightKg: 10, dailyConsumptionKg: 1.2, averageConsumptionKg: 1.1, supplier: "VetPro Supplies", costPerBag: 18, lastPurchase: "2026-07-09", nextPurchase: "2026-08-09", minimumBags: 4 },
  { id: "feed-6", farmId: "farm-2", flockId: "flock-4", type: "Layer feed", bags: 120, bagWeightKg: 50, dailyConsumptionKg: 128.5, averageConsumptionKg: 127, supplier: "Accra Feed Hub", costPerBag: 28, lastPurchase: "2026-07-21", nextPurchase: "2026-07-31", minimumBags: 60 },
];

export const feedTransitions: FeedTransition[] = [
  {
    id: "ft-1",
    farmId: "farm-1",
    flockId: "flock-1",
    current: "Starter feed",
    next: "Grower feed",
    recommendedDate: "2026-08-22",
    status: "Planned",
    plan: [
      { day: 1, currentPct: 75, newPct: 25 },
      { day: 2, currentPct: 75, newPct: 25 },
      { day: 3, currentPct: 50, newPct: 50 },
      { day: 4, currentPct: 25, newPct: 75 },
      { day: 5, currentPct: 0, newPct: 100 },
    ],
    notes: "Dummy recommendation — adjust with your veterinarian's guidance.",
  },
  {
    id: "ft-2",
    farmId: "farm-1",
    flockId: "flock-2",
    current: "Grower feed",
    next: "Layer feed",
    recommendedDate: "2026-08-01",
    status: "In progress",
    plan: [
      { day: 1, currentPct: 75, newPct: 25 },
      { day: 2, currentPct: 75, newPct: 25 },
      { day: 3, currentPct: 50, newPct: 50 },
      { day: 4, currentPct: 25, newPct: 75 },
      { day: 5, currentPct: 0, newPct: 100 },
    ],
  },
];

export const waterRecords: WaterRecord[] = [
  { id: "water-1", farmId: "farm-1", houseId: "house-1", flockId: "flock-1", consumedTodayL: 42, averageDailyL: 39, tankLevelPct: 72, source: "Borehole", lastCleaning: "2026-07-18", nextCleaning: "2026-08-01", medication: "Vitamin + electrolytes", drinkerStatus: "good", leakSuspected: false, qualityNotes: "Clear, no odour. pH 7.1." },
  { id: "water-2", farmId: "farm-1", houseId: "house-2", flockId: "flock-2", consumedTodayL: 88, averageDailyL: 96, tankLevelPct: 54, source: "Borehole", lastCleaning: "2026-07-14", nextCleaning: "2026-07-28", drinkerStatus: "warning", leakSuspected: false, qualityNotes: "Intake 8% below average — check nipple drinkers." },
  { id: "water-3", farmId: "farm-1", houseId: "house-4", flockId: "flock-3", consumedTodayL: 186, averageDailyL: 178, tankLevelPct: 31, source: "Municipal + storage tank", lastCleaning: "2026-07-05", nextCleaning: "2026-07-26", medication: "None", drinkerStatus: "critical", leakSuspected: true, qualityNotes: "Wet litter near drinker line 3, possible leak." },
  { id: "water-4", farmId: "farm-2", houseId: "house-6", flockId: "flock-4", consumedTodayL: 268, averageDailyL: 262, tankLevelPct: 80, source: "Borehole", lastCleaning: "2026-07-20", nextCleaning: "2026-08-03", drinkerStatus: "good", leakSuspected: false, qualityNotes: "Normal." },
];

export const eggRecords: EggRecord[] = [
  // Active young flock has no production yet.
  ...Array.from({ length: 14 }).map((_, i) => {
    const base = 640 + Math.round(Math.sin(i / 2) * 22) + i;
    return {
      id: `egg-${i}`,
      farmId: "farm-1",
      flockId: "flock-3",
      date: day(i - 13),
      total: base,
      good: base - 18,
      broken: 7,
      dirty: 11,
      small: 62,
      medium: 320,
      large: base - 382,
      productionPct: Math.round((base / 742) * 1000) / 10,
      avgWeightG: 62 + (i % 3),
      soldCrates: Math.round((base - 18) / 30),
      revenue: Math.round(((base - 18) / 30) * 4.6 * 100) / 100,
    } as EggRecord;
  }),
];

export const healthObservations: HealthObservation[] = [
  { id: "ho-1", farmId: "farm-1", houseId: "house-1", flockId: "flock-1", date: day(-1), signs: ["Weak birds", "Poor appetite"], affectedBirds: 3, notes: "Three chicks sitting apart from the brooder ring, moved to isolation.", staffId: "staff-2", vetContacted: false, imagePlaceholder: true, severity: "Medium" },
  { id: "ho-2", farmId: "farm-1", houseId: "house-4", flockId: "flock-3", date: day(-2), signs: ["Reduced egg production", "Diarrhoea"], affectedBirds: 12, notes: "Production dipped 4%, watery droppings in row 2.", staffId: "staff-3", vetContacted: true, imagePlaceholder: false, severity: "High" },
  { id: "ho-3", farmId: "farm-1", houseId: "house-2", flockId: "flock-2", date: day(-4), signs: ["Sneezing"], affectedBirds: 5, notes: "Mild sneezing after morning cleaning — dust suspected.", staffId: "staff-3", vetContacted: false, imagePlaceholder: false, severity: "Low" },
  { id: "ho-4", farmId: "farm-1", houseId: "house-1", flockId: "flock-1", date: day(-8), signs: ["Sudden mortality"], affectedBirds: 2, notes: "Two chicks found dead, no clinical signs before.", staffId: "staff-4", vetContacted: true, imagePlaceholder: true, severity: "High" },
];

export const vaccinations: Vaccination[] = [
  { id: "vac-1", farmId: "farm-1", houseId: "house-1", flockId: "flock-1", vaccine: "Marek's vaccine", disease: "Marek's disease", recommendedAge: "Day 1", scheduledDate: "2026-07-04", status: "Completed", dosage: "0.2 ml", method: "Subcutaneous injection", staffId: "staff-5", notes: "Done at hatchery." },
  { id: "vac-2", farmId: "farm-1", houseId: "house-1", flockId: "flock-1", vaccine: "Newcastle (Hitchner B1)", disease: "Newcastle disease", recommendedAge: "Day 7", scheduledDate: "2026-07-11", status: "Completed", dosage: "1 drop", method: "Eye drop", staffId: "staff-2" },
  { id: "vac-3", farmId: "farm-1", houseId: "house-1", flockId: "flock-1", vaccine: "Gumboro (IBD)", disease: "Gumboro", recommendedAge: "Day 14", scheduledDate: "2026-07-18", status: "Completed", dosage: "1 drop", method: "Drinking water", staffId: "staff-2" },
  { id: "vac-4", farmId: "farm-1", houseId: "house-1", flockId: "flock-1", vaccine: "Newcastle (Lasota)", disease: "Newcastle disease", recommendedAge: "Day 21", scheduledDate: day(1), status: "Scheduled", dosage: "1 drop", method: "Drinking water", staffId: "staff-2", notes: "Withhold water 2 hours before administration." },
  { id: "vac-5", farmId: "farm-1", houseId: "house-2", flockId: "flock-2", vaccine: "Infectious bronchitis", disease: "Infectious bronchitis", recommendedAge: "Week 16", scheduledDate: day(-3), status: "Overdue", dosage: "1 dose", method: "Spray", staffId: "staff-3" },
  { id: "vac-6", farmId: "farm-1", houseId: "house-4", flockId: "flock-3", vaccine: "Fowl pox", disease: "Fowl pox", recommendedAge: "Week 10", scheduledDate: "2025-08-20", status: "Completed", dosage: "0.01 ml", method: "Wing web", staffId: "staff-5" },
  { id: "vac-7", farmId: "farm-2", houseId: "house-6", flockId: "flock-4", vaccine: "Newcastle (Lasota booster)", disease: "Newcastle disease", recommendedAge: "Every 8 weeks", scheduledDate: day(4), status: "Scheduled", dosage: "1 dose", method: "Drinking water", staffId: "staff-8" },
];

export const biosecurityChecklist: BiosecurityCheck[] = [
  { id: "bs-1", label: "Footbath changed", done: true },
  { id: "bs-2", label: "Correct disinfectant used", done: true },
  { id: "bs-3", label: "Farm entrance cleaned", done: true },
  { id: "bs-4", label: "Visitors logged", done: false },
  { id: "bs-5", label: "Vehicles disinfected", done: false },
  { id: "bs-6", label: "Staff wearing farm clothing", done: true },
  { id: "bs-7", label: "Hands sanitised", done: true },
  { id: "bs-8", label: "Dead birds disposed of correctly", done: true },
  { id: "bs-9", label: "Equipment disinfected", done: false },
  { id: "bs-10", label: "Rodent-control inspection completed", done: false },
  { id: "bs-11", label: "Farm doors secured", done: true },
  { id: "bs-12", label: "Water source checked", done: true },
  { id: "bs-13", label: "Poultry house access controlled", done: true },
  { id: "bs-14", label: "Isolation area checked", done: false },
];

export const visitorLogs: VisitorLog[] = [
  { id: "vl-1", farmId: "farm-1", name: "Dr. Efua Danso", phone: "+233 50 220 7788", houseId: "house-4", reason: "Routine flock inspection", arrival: `${today} 08:15`, departure: `${today} 09:40`, lastFarmVisited: "None in last 72 hours", declaration: true, disinfected: true, staffId: "staff-2" },
  { id: "vl-2", farmId: "farm-1", name: "Ashanti Feeds driver", phone: "+233 24 660 1188", reason: "Feed delivery", arrival: `${day(-1)} 11:05`, departure: `${day(-1)} 11:35`, lastFarmVisited: "Ejisu layer farm (2 days ago)", declaration: true, disinfected: true, staffId: "staff-3" },
  { id: "vl-3", farmId: "farm-1", name: "Kwabena Osei", phone: "+233 27 331 4455", houseId: "house-1", reason: "Egg buyer visit", arrival: `${day(-2)} 15:20`, lastFarmVisited: "Unknown", declaration: false, disinfected: false, staffId: "staff-4" },
];

export const footbathLogs: FootbathLog[] = [
  { id: "fb-1", farmId: "farm-1", entrance: "Main gate", date: today, time: "06:30", chemical: "Virkon S", dilution: "Recorded per label", staffId: "staff-2", condition: "Clean", replacementTime: "18:30" },
  { id: "fb-2", farmId: "farm-1", entrance: "House 1 entrance", date: today, time: "06:45", chemical: "TH4", dilution: "Recorded per label", staffId: "staff-4", condition: "Needs replacement", replacementTime: "12:00" },
  { id: "fb-3", farmId: "farm-1", entrance: "Layer House entrance", date: day(-1), time: "07:00", chemical: "Chlorine solution", dilution: "Recorded per label", staffId: "staff-3", condition: "Dirty", replacementTime: "16:00" },
  { id: "fb-4", farmId: "farm-2", entrance: "Main gate", date: today, time: "06:10", chemical: "Iodophor disinfectant", dilution: "Recorded per label", staffId: "staff-8", condition: "Clean", replacementTime: "18:00" },
];

export const alerts: FarmAlert[] = [
  { id: "al-1", farmId: "farm-1", houseId: "house-1", flockId: "flock-1", title: "High temperature detected", description: "House 1 reached 33.4°C, above the 31°C brooding threshold for week 3.", severity: "Critical", category: "Temperature", createdAt: `${today} 13:12`, status: "New", recommendedAction: "Increase ventilation and check brooder settings.", notes: [], timeline: [{ at: `${today} 13:12`, text: "Alert created by temperature rule" }] },
  { id: "al-2", farmId: "farm-1", houseId: "house-1", flockId: "flock-1", title: "Starter feed running low", description: "18 bags remaining, below the minimum of 20 bags.", severity: "High", category: "Feed", createdAt: `${today} 08:02`, status: "Acknowledged", assignedTo: "staff-2", recommendedAction: "Place order with Ashanti Feeds Ltd.", notes: ["Called supplier, delivery expected Monday."], timeline: [{ at: `${today} 08:02`, text: "Alert created by feed stock rule" }, { at: `${today} 08:40`, text: "Acknowledged by Ama Boateng" }] },
  { id: "al-3", farmId: "farm-1", houseId: "house-1", flockId: "flock-1", title: "Vaccination due tomorrow", description: "Newcastle (Lasota) scheduled for day 21.", severity: "Medium", category: "Vaccination", createdAt: `${today} 07:00`, status: "Assigned", assignedTo: "staff-2", recommendedAction: "Prepare drinking-water vaccination for the morning.", notes: [], timeline: [{ at: `${today} 07:00`, text: "Alert created by vaccination schedule" }, { at: `${today} 07:15`, text: "Assigned to Ama Boateng" }] },
  { id: "al-4", farmId: "farm-1", title: "Footbath requires replacement", description: "House 1 entrance footbath marked as needing replacement at 12:00.", severity: "Medium", category: "Biosecurity", createdAt: `${today} 12:05`, status: "In progress", assignedTo: "staff-4", recommendedAction: "Replace solution following the manufacturer's label.", notes: [], timeline: [{ at: `${today} 12:05`, text: "Alert created from footbath log" }] },
  { id: "al-5", farmId: "farm-1", houseId: "house-2", flockId: "flock-2", title: "Water consumption below normal", description: "House 2 intake is 8% below the 7-day average.", severity: "High", category: "Water", createdAt: `${today} 10:30`, status: "New", recommendedAction: "Inspect nipple drinkers and water pressure.", notes: [], timeline: [{ at: `${today} 10:30`, text: "Alert created by water intake rule" }] },
  { id: "al-6", farmId: "farm-1", houseId: "house-1", title: "Unusual bird inactivity detected", description: "AI camera flagged 2 birds not moving for over 20 minutes.", severity: "Medium", category: "AI camera", createdAt: `${today} 09:48`, status: "Acknowledged", assignedTo: "staff-3", recommendedAction: "Physically inspect flagged zone.", notes: [], timeline: [{ at: `${today} 09:48`, text: "Detection escalated to alert" }] },
  { id: "al-7", farmId: "farm-1", title: "Medicine stock running low", description: "Oxytetracycline soluble powder at 2 sachets (minimum 5).", severity: "Low", category: "Inventory", createdAt: `${day(-1)} 16:20`, status: "Resolved", assignedTo: "staff-6", recommendedAction: "Reorder from VetPro Supplies.", notes: ["Order placed."], timeline: [{ at: `${day(-1)} 16:20`, text: "Alert created" }, { at: `${today} 09:00`, text: "Resolved by Nana Adjei" }] },
  { id: "al-8", farmId: "farm-1", houseId: "house-4", title: "Daily health check not completed", description: "Layer House health check is still outstanding for today.", severity: "Medium", category: "Staff tasks", createdAt: `${today} 11:00`, status: "New", recommendedAction: "Complete the health check before 15:00.", notes: [], timeline: [{ at: `${today} 11:00`, text: "Alert created by task rule" }] },
  { id: "al-9", farmId: "farm-1", houseId: "house-4", flockId: "flock-3", title: "Mortality above expected level", description: "3 birds lost in Layer House today, above the 0.3% daily threshold.", severity: "Critical", category: "Mortality", createdAt: `${today} 14:05`, status: "New", recommendedAction: "Contact veterinarian and review isolation.", notes: [], timeline: [{ at: `${today} 14:05`, text: "Alert created by mortality rule" }] },
  { id: "al-10", farmId: "farm-1", houseId: "house-2", title: "Poultry house door left open", description: "House 2 door reported open at 22:40 last night.", severity: "High", category: "Equipment", createdAt: `${day(-1)} 22:40`, status: "Dismissed", recommendedAction: "Secure doors during night rounds.", notes: ["Door was closed during rounds; sensor false positive."], timeline: [{ at: `${day(-1)} 22:40`, text: "Alert created" }, { at: `${today} 06:10`, text: "Dismissed by Kwesi Mensah" }] },
  { id: "al-11", farmId: "farm-2", houseId: "house-7", title: "Humidity outside target range", description: "House B humidity at 74%, above the 70% maximum.", severity: "Medium", category: "Humidity", createdAt: `${today} 12:30`, status: "New", recommendedAction: "Increase air exchange rate.", notes: [], timeline: [{ at: `${today} 12:30`, text: "Alert created by humidity rule" }] },
];

export const alertRules: AlertRule[] = [
  { id: "ar-1", farmId: "farm-1", name: "Brooder temperature ceiling", category: "Temperature", metric: "House temperature", operator: "above", value: "31 °C", severity: "Critical", enabled: true },
  { id: "ar-2", farmId: "farm-1", name: "Night temperature floor", category: "Temperature", metric: "House temperature", operator: "below", value: "24 °C", severity: "High", enabled: true },
  { id: "ar-3", farmId: "farm-1", name: "Humidity comfort band", category: "Humidity", metric: "House humidity", operator: "outside range", value: "50–70 %", severity: "Medium", enabled: true },
  { id: "ar-4", farmId: "farm-1", name: "Feed stock minimum", category: "Feed", metric: "Feed bags in store", operator: "below", value: "20 bags", severity: "High", enabled: true },
  { id: "ar-5", farmId: "farm-1", name: "Low water intake", category: "Water", metric: "Daily water intake", operator: "below", value: "85 % of average", severity: "High", enabled: true },
  { id: "ar-6", farmId: "farm-1", name: "Mortality spike", category: "Mortality", metric: "Daily mortality", operator: "above", value: "0.3 %", severity: "Critical", enabled: true },
  { id: "ar-7", farmId: "farm-1", name: "Vaccination overdue", category: "Vaccination", metric: "Scheduled vaccination", operator: "overdue", value: "1 day", severity: "High", enabled: true },
  { id: "ar-8", farmId: "farm-1", name: "Biosecurity task incomplete", category: "Biosecurity", metric: "Daily checklist", operator: "incomplete", value: "by 10:00", severity: "Medium", enabled: true },
  { id: "ar-9", farmId: "farm-1", name: "Inventory near expiry", category: "Inventory", metric: "Item expiry", operator: "below", value: "30 days", severity: "Low", enabled: false },
  { id: "ar-10", farmId: "farm-1", name: "Staff task overdue", category: "Staff tasks", metric: "Task due time", operator: "overdue", value: "2 hours", severity: "Medium", enabled: true },
  { id: "ar-11", farmId: "farm-1", name: "Egg production below target", category: "Egg production", metric: "Production rate", operator: "below", value: "82 %", severity: "Medium", enabled: true },
];

export const alertConfigs: AlertConfig[] = farms.map((f) => ({
  farmId: f.id,
  categories: ["Feed", "Water", "Temperature", "Humidity", "Mortality", "Bird health", "Vaccination", "Biosecurity", "Inventory", "Egg production", "Equipment", "Staff tasks", "AI camera", "Environment"],
  minimumSeverity: "Low",
  recipients: f.id === "farm-1" ? ["staff-1", "staff-2", "staff-5"] : ["staff-8"],
  quietHours: { from: "22:00", to: "05:00", enabled: true },
  immediate: true,
  dailySummary: true,
  weeklyReport: f.id === "farm-1",
  escalationMinutes: 30,
  emergencyContact: "+233 50 220 7788 (Dr. Efua Danso)",
  defaultAssignee: f.id === "farm-1" ? "staff-2" : "staff-8",
  channels: { "In-app": true, Email: true, SMS: true, WhatsApp: false, "Push notification": true },
  thresholds: { tempMin: 24, tempMax: 31, humidityMin: 50, humidityMax: 70, feedBagsMin: 20, mortalityPct: 0.3 },
}));

export const tasks: FarmTask[] = [
  { id: "task-1", farmId: "farm-1", houseId: "house-1", flockId: "flock-1", title: "Feed birds", description: "Morning and afternoon starter feed rations.", assignedTo: "staff-4", dueDate: today, dueTime: "07:00", priority: "High", status: "Completed", recurrence: "Daily", checklist: [{ id: "c1", label: "Morning ration", done: true }, { id: "c2", label: "Afternoon ration", done: true }] },
  { id: "task-2", farmId: "farm-1", houseId: "house-1", flockId: "flock-1", title: "Refill drinkers", description: "Clean and refill all drinkers in House 1.", assignedTo: "staff-4", dueDate: today, dueTime: "08:00", priority: "High", status: "In progress", recurrence: "Daily", checklist: [{ id: "c1", label: "Rinse drinkers", done: true }, { id: "c2", label: "Refill", done: false }] },
  { id: "task-3", farmId: "farm-1", houseId: "house-1", flockId: "flock-1", title: "Check weak birds", description: "Inspect brooder ring for weak or isolated chicks.", assignedTo: "staff-2", dueDate: today, dueTime: "09:30", priority: "Medium", status: "Not started", recurrence: "Daily", checklist: [] },
  { id: "task-4", farmId: "farm-1", title: "Change footbath", description: "Replace footbath solution at House 1 entrance.", assignedTo: "staff-4", dueDate: today, dueTime: "12:00", priority: "High", status: "Overdue", recurrence: "Daily", checklist: [] },
  { id: "task-5", farmId: "farm-1", houseId: "house-1", flockId: "flock-1", title: "Record mortality", description: "Log mortality figures for the day.", assignedTo: "staff-3", dueDate: today, dueTime: "17:00", priority: "Medium", status: "Not started", recurrence: "Daily", checklist: [] },
  { id: "task-6", farmId: "farm-1", title: "Clean farm entrance", description: "Sweep and disinfect the main entrance.", assignedTo: "staff-4", dueDate: today, dueTime: "16:00", priority: "Low", status: "Not started", recurrence: "Daily", checklist: [] },
  { id: "task-7", farmId: "farm-1", houseId: "house-1", title: "Inspect house temperature", description: "Verify brooder temperature against week-3 target.", assignedTo: "staff-2", dueDate: today, dueTime: "14:00", priority: "High", status: "In progress", recurrence: "Daily", checklist: [] },
  { id: "task-8", farmId: "farm-1", houseId: "house-4", flockId: "flock-3", title: "Collect eggs", description: "Three collection rounds in the Layer House.", assignedTo: "staff-3", dueDate: today, dueTime: "10:00", priority: "High", status: "Completed", recurrence: "Daily", checklist: [{ id: "c1", label: "Round 1", done: true }, { id: "c2", label: "Round 2", done: true }, { id: "c3", label: "Round 3", done: true }] },
  { id: "task-9", farmId: "farm-1", title: "Update inventory", description: "Reconcile feed and medicine stock counts.", assignedTo: "staff-6", dueDate: day(1), dueTime: "11:00", priority: "Medium", status: "Not started", recurrence: "Weekly", checklist: [] },
  { id: "task-10", farmId: "farm-1", houseId: "house-1", flockId: "flock-1", title: "Complete vaccination", description: "Newcastle (Lasota) via drinking water.", assignedTo: "staff-2", dueDate: day(1), dueTime: "07:30", priority: "High", status: "Not started", recurrence: "None", checklist: [{ id: "c1", label: "Withhold water 2 hours", done: false }, { id: "c2", label: "Mix vaccine", done: false }, { id: "c3", label: "Record batch number", done: false }] },
  { id: "task-11", farmId: "farm-1", houseId: "house-4", title: "Clean water tank", description: "Scheduled tank cleaning and flush.", assignedTo: "staff-4", dueDate: day(1), dueTime: "13:00", priority: "Medium", status: "Not started", recurrence: "Monthly", checklist: [] },
  { id: "task-12", farmId: "farm-2", houseId: "house-6", title: "Collect eggs", description: "Morning and afternoon collection.", assignedTo: "staff-9", dueDate: today, dueTime: "09:00", priority: "High", status: "Completed", recurrence: "Daily", checklist: [] },
];

export const cameraZones: CameraZone[] = [
  { id: "cam-1", farmId: "farm-1", name: "House 1", online: true, lastFrame: "12 seconds ago" },
  { id: "cam-2", farmId: "farm-1", name: "House 2", online: true, lastFrame: "8 seconds ago" },
  { id: "cam-3", farmId: "farm-1", name: "Feed area", online: true, lastFrame: "22 seconds ago" },
  { id: "cam-4", farmId: "farm-1", name: "Water area", online: false, lastFrame: "14 minutes ago" },
  { id: "cam-5", farmId: "farm-1", name: "Isolation area", online: true, lastFrame: "5 seconds ago" },
  { id: "cam-6", farmId: "farm-1", name: "Farm entrance", online: true, lastFrame: "3 seconds ago" },
  { id: "cam-7", farmId: "farm-2", name: "House A", online: true, lastFrame: "9 seconds ago" },
];

export const detections: Detection[] = [
  { id: "det-1", farmId: "farm-1", zoneId: "cam-1", type: "Bird not moving", confidence: 0.91, at: `${today} 09:48`, handled: false },
  { id: "det-2", farmId: "farm-1", zoneId: "cam-1", type: "Bird isolated", confidence: 0.84, at: `${today} 09:52`, handled: false },
  { id: "det-3", farmId: "farm-1", zoneId: "cam-2", type: "Possible lameness", confidence: 0.72, at: `${today} 10:14`, handled: false },
  { id: "det-4", farmId: "farm-1", zoneId: "cam-2", type: "Overcrowding", confidence: 0.68, at: `${today} 10:41`, handled: true },
  { id: "det-5", farmId: "farm-1", zoneId: "cam-1", type: "Aggressive pecking", confidence: 0.77, at: `${today} 11:03`, handled: false },
  { id: "det-6", farmId: "farm-1", zoneId: "cam-3", type: "Empty feeder", confidence: 0.95, at: `${today} 11:20`, handled: false },
  { id: "det-7", farmId: "farm-1", zoneId: "cam-4", type: "Empty drinker", confidence: 0.88, at: `${today} 11:35`, handled: true },
  { id: "det-8", farmId: "farm-1", zoneId: "cam-5", type: "Dead bird", confidence: 0.93, at: `${today} 12:02`, handled: false },
  { id: "det-9", farmId: "farm-1", zoneId: "cam-2", type: "Dirty litter", confidence: 0.64, at: `${today} 12:44`, handled: false },
  { id: "det-10", farmId: "farm-1", zoneId: "cam-6", type: "Unauthorised entrance", confidence: 0.81, at: `${today} 13:10`, handled: false },
];

export const environmentReadings: EnvironmentReading[] = [
  { id: "env-1", farmId: "farm-1", houseId: "house-1", temperature: 30, humidity: 67, ammoniaPpm: 9, co2Ppm: 1450, lightLux: 22, ventilation: "good", outdoor: "31°C, partly cloudy", waterTempC: 26, thresholds: { tempMin: 28, tempMax: 31, humidityMin: 50, humidityMax: 70, ammoniaMax: 20, co2Max: 3000 } },
  { id: "env-2", farmId: "farm-1", houseId: "house-2", temperature: 27, humidity: 61, ammoniaPpm: 14, co2Ppm: 1980, lightLux: 34, ventilation: "good", outdoor: "31°C, partly cloudy", waterTempC: 27, thresholds: { tempMin: 22, tempMax: 28, humidityMin: 50, humidityMax: 70, ammoniaMax: 20, co2Max: 3000 } },
  { id: "env-3", farmId: "farm-1", houseId: "house-4", temperature: 26, humidity: 64, ammoniaPpm: 23, co2Ppm: 2650, lightLux: 41, ventilation: "warning", outdoor: "31°C, partly cloudy", waterTempC: 28, thresholds: { tempMin: 20, tempMax: 27, humidityMin: 50, humidityMax: 70, ammoniaMax: 20, co2Max: 3000 } },
  { id: "env-4", farmId: "farm-2", houseId: "house-6", temperature: 28, humidity: 63, ammoniaPpm: 11, co2Ppm: 1720, lightLux: 38, ventilation: "good", outdoor: "29°C, humid", waterTempC: 27, thresholds: { tempMin: 20, tempMax: 29, humidityMin: 50, humidityMax: 70, ammoniaMax: 20, co2Max: 3000 } },
];

export const inventory: InventoryItem[] = [
  { id: "inv-1", farmId: "farm-1", name: "Starter feed (50 kg)", category: "Feed", quantity: 18, unit: "bags", minimum: 20, supplier: "Ashanti Feeds Ltd", cost: 34, location: "Feed store A", expiry: "2026-10-15" },
  { id: "inv-2", farmId: "farm-1", name: "Grower feed (50 kg)", category: "Feed", quantity: 42, unit: "bags", minimum: 25, supplier: "Ashanti Feeds Ltd", cost: 31, location: "Feed store A", expiry: "2026-11-02" },
  { id: "inv-3", farmId: "farm-1", name: "Newcastle Lasota vaccine", category: "Vaccines", quantity: 4, unit: "vials", minimum: 3, supplier: "VetPro Supplies", cost: 12, location: "Cold room", expiry: "2026-08-12" },
  { id: "inv-4", farmId: "farm-1", name: "Gumboro vaccine", category: "Vaccines", quantity: 2, unit: "vials", minimum: 3, supplier: "VetPro Supplies", cost: 14, location: "Cold room", expiry: "2026-09-30" },
  { id: "inv-5", farmId: "farm-1", name: "Oxytetracycline powder", category: "Medicine", quantity: 2, unit: "sachets", minimum: 5, supplier: "VetPro Supplies", cost: 6, location: "Medicine cabinet", expiry: "2027-01-20" },
  { id: "inv-6", farmId: "farm-1", name: "Virkon S", category: "Disinfectants", quantity: 3, unit: "kg", minimum: 2, supplier: "AgriClean GH", cost: 22, location: "Biosecurity store", expiry: "2027-06-01" },
  { id: "inv-7", farmId: "farm-1", name: "TH4 disinfectant", category: "Disinfectants", quantity: 5, unit: "litres", minimum: 3, supplier: "AgriClean GH", cost: 19, location: "Biosecurity store", expiry: "2026-08-05" },
  { id: "inv-8", farmId: "farm-1", name: "Vitamin + electrolytes", category: "Supplements", quantity: 9, unit: "packs", minimum: 4, supplier: "VetPro Supplies", cost: 8, location: "Medicine cabinet", expiry: "2026-12-11" },
  { id: "inv-9", farmId: "farm-1", name: "Detergent", category: "Cleaning supplies", quantity: 6, unit: "litres", minimum: 2, supplier: "Kumasi Traders", cost: 4, location: "Utility room" },
  { id: "inv-10", farmId: "farm-1", name: "Brooder heat lamps", category: "Farm equipment", quantity: 12, unit: "units", minimum: 6, supplier: "Poultry Tech GH", cost: 15, location: "Equipment shed" },
  { id: "inv-11", farmId: "farm-1", name: "Egg trays (30-cell)", category: "Egg trays", quantity: 240, unit: "trays", minimum: 150, supplier: "PackRite", cost: 0.4, location: "Egg room" },
  { id: "inv-12", farmId: "farm-1", name: "Egg cartons", category: "Packaging", quantity: 90, unit: "cartons", minimum: 100, supplier: "PackRite", cost: 0.6, location: "Egg room" },
  { id: "inv-13", farmId: "farm-1", name: "Overalls", category: "Protective clothing", quantity: 8, unit: "sets", minimum: 6, supplier: "SafeWear", cost: 17, location: "Changing room" },
  { id: "inv-14", farmId: "farm-2", name: "Layer feed (50 kg)", category: "Feed", quantity: 120, unit: "bags", minimum: 60, supplier: "Accra Feed Hub", cost: 28, location: "Feed store", expiry: "2026-10-28" },
];

export const financeEntries: FinanceEntry[] = [
  { id: "fin-1", farmId: "farm-1", kind: "expense", category: "Feed purchases", amount: 1450, date: day(-6), reference: "INV-2291", party: "Ashanti Feeds Ltd", status: "Paid" },
  { id: "fin-2", farmId: "farm-1", kind: "expense", category: "Medicine purchases", amount: 280, date: day(-9), reference: "INV-1180", party: "VetPro Supplies", status: "Paid" },
  { id: "fin-3", farmId: "farm-1", kind: "expense", category: "Utilities", amount: 160, date: day(-4), reference: "ECG-0725", party: "ECG", status: "Paid" },
  { id: "fin-4", farmId: "farm-1", kind: "expense", category: "Staff costs", amount: 600, date: day(-2), reference: "PAY-07", party: "Farm payroll", status: "Pending" },
  { id: "fin-5", farmId: "farm-1", kind: "expense", category: "Equipment costs", amount: 220, date: day(-11), reference: "INV-3320", party: "Poultry Tech GH", status: "Paid" },
  { id: "fin-6", farmId: "farm-1", kind: "revenue", category: "Egg sales", amount: 0, date: today, reference: "SALE-0000", party: "Layer Batch 001", status: "Pending" },
  { id: "fin-7", farmId: "farm-1", kind: "revenue", category: "Egg sales", amount: 2180, date: day(-5), reference: "SALE-0771", party: "Kumasi Central Market", status: "Paid" },
  { id: "fin-8", farmId: "farm-1", kind: "revenue", category: "Bird sales", amount: 350, date: day(-3), reference: "SALE-0774", party: "Local buyer", status: "Paid" },
  { id: "fin-9", farmId: "farm-1", kind: "revenue", category: "Other income", amount: 120, date: day(-8), reference: "SALE-0768", party: "Manure sale", status: "Paid" },
  { id: "fin-10", farmId: "farm-2", kind: "expense", category: "Feed purchases", amount: 3360, date: day(-4), reference: "INV-8891", party: "Accra Feed Hub", status: "Paid" },
  { id: "fin-11", farmId: "farm-2", kind: "revenue", category: "Egg sales", amount: 5240, date: day(-2), reference: "SALE-1120", party: "Accra distributor", status: "Paid" },
];

/* ------------------------------- chart series ------------------------------ */

const labels7 = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const series = {
  feed: labels7.map((label, i) => ({ label, kg: 16.5 + i * 0.55, average: 18 })) as SeriesPoint[],
  water: labels7.map((label, i) => ({ label, litres: 36 + i * 1.2, average: 39 })) as SeriesPoint[],
  mortality: labels7.map((label, i) => ({ label, birds: [1, 0, 1, 0, 2, 0, 0][i] })) as SeriesPoint[],
  temperature: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"].map((label, i) => ({ label, celsius: [28.4, 27.9, 29.6, 33.4, 31.2, 29.5][i], min: 28, max: 31 })) as SeriesPoint[],
  humidity: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"].map((label, i) => ({ label, percent: [70, 71, 66, 61, 64, 68][i], min: 50, max: 70 })) as SeriesPoint[],
  expenses: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"].map((label, i) => ({ label, amount: [1980, 2240, 2110, 2620, 2480, 2710][i] })) as SeriesPoint[],
  revenue: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"].map((label, i) => ({ label, amount: [2400, 2850, 2600, 3100, 2950, 2650][i] })) as SeriesPoint[],
  eggs: labels7.map((label, i) => ({ label, eggs: [628, 641, 655, 634, 662, 671, 658][i], target: 650 })) as SeriesPoint[],
  alerts: labels7.map((label, i) => ({ label, created: [4, 6, 3, 7, 5, 8, 6][i], resolved: [3, 5, 4, 5, 6, 6, 5][i] })) as SeriesPoint[],
};

/* ------------------------------- permissions ------------------------------ */

export const rolePermissions: Record<StaffRole, { modules: ModuleKey[] | "all"; canEdit: boolean; canManageStaff: boolean }> = {
  "Farm Owner": { modules: "all", canEdit: true, canManageStaff: true },
  "Farm Manager": { modules: "all", canEdit: true, canManageStaff: true },
  Supervisor: {
    modules: ["dashboard", "houses", "flocks", "feed", "water", "eggs", "health", "vaccination", "biosecurity", "alerts", "camera", "environment", "inventory", "tasks", "staff", "reports"],
    canEdit: true,
    canManageStaff: false,
  },
  "Farm Worker": {
    modules: ["dashboard", "houses", "flocks", "feed", "water", "eggs", "health", "biosecurity", "tasks", "alerts"],
    canEdit: true,
    canManageStaff: false,
  },
  Veterinarian: {
    modules: ["dashboard", "flocks", "health", "vaccination", "biosecurity", "alerts", "environment", "inventory", "reports"],
    canEdit: true,
    canManageStaff: false,
  },
  Accountant: {
    modules: ["dashboard", "finance", "inventory", "reports", "farms"],
    canEdit: true,
    canManageStaff: false,
  },
  Viewer: { modules: "all", canEdit: false, canManageStaff: false },
};

export const feedTypes = ["Starter feed", "Grower feed", "Layer feed", "Finisher feed", "Supplements", "Custom feed"];
export const disinfectants = ["Virkon S", "Chlorine solution", "TH4", "Iodophor disinfectant"];
export const detectionTypes = ["Bird not moving", "Bird isolated", "Possible lameness", "Overcrowding", "Aggressive pecking", "Empty feeder", "Empty drinker", "Dead bird", "Dirty litter", "Unauthorised entrance"];
export const TODAY = today;
export const dayOffset = day;
