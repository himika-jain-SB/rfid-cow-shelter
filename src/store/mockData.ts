import { Animal, Donor, Alert, ScanLog } from "@/types";

export const animals: Animal[] = [
  {
    id: "a-001",
    tagId: "RFID-0001",
    name: "Gauri",
    breed: "Gir",
    dob: "2021-03-10",
    gender: "Female",
    weightKg: 420,
    fertilityStatus: "Lactating",
    sponsoredBy: "d-001",
    status: "Active",
    vaccinations: [
      { id: "v1", vaccine: "FMD", date: "2024-09-10", dueDate: "2025-09-10" },
      { id: "v2", vaccine: "HS", date: "2025-02-16", dueDate: "2026-02-16" },
    ],
    health: [{ id: "h1", type: "Checkup", date: "2025-06-01", notes: "Healthy" }],
    feeding: [
      { id: "f1", date: "2025-08-30", ration: "Fodder Mix", amountKg: 12 },
      { id: "f2", date: "2025-08-31", ration: "Fodder Mix", amountKg: 12, special: true },
    ],
    movements: [
      { id: "m1", time: "2025-08-31T09:10:00Z", gate: "North", direction: "IN", zone: "Shed A" },
    ],
  },
  {
    id: "a-002",
    tagId: "RFID-0002",
    name: "Nandi",
    breed: "Sahiwal",
    dob: "2022-01-05",
    gender: "Male",
    weightKg: 350,
    status: "Active",
    vaccinations: [
      { id: "v3", vaccine: "FMD", date: "2025-03-11", dueDate: "2026-03-11" },
    ],
    health: [],
    feeding: [],
    movements: [],
  },
];

export const donors: Donor[] = [
  {
    id: "d-001",
    name: "Anita Sharma",
    email: "anita@example.com",
    animalsSponsored: ["a-001"],
    totalDonated: 52000,
    donations: [
      {
        id: "don-a1",
        donorId: "d-001",
        amount: 20000,
        date: "2025-06-10",
        purpose: "Medical Supplies",
        receiptUrl: "/receipts/receipt-a1.pdf",
      },
      {
        id: "don-a2",
        donorId: "d-001",
        amount: 32000,
        date: "2025-08-01",
        purpose: "Animal Feed",
        receiptUrl: "/receipts/receipt-a2.pdf",
      },
    ],
  },
  {
    id: "d-002",
    name: "Green NGO",
    animalsSponsored: ["a-002"],
    totalDonated: 120000,
    donations: [
      {
        id: "don-b1",
        donorId: "d-002",
        amount: 50000,
        date: "2025-05-20",
        purpose: "Shelter Construction",
        receiptUrl: "/receipts/receipt-b1.pdf",
      },
      {
        id: "don-b2",
        donorId: "d-002",
        amount: 70000,
        date: "2025-07-12",
        purpose: "Animal Welfare Fund",
        receiptUrl: "/receipts/receipt-b2.pdf",
      },
    ],
  },
];

export const alerts: Alert[] = [
  {
    id: "al-1",
    type: "VaccinationDue",
    message: "FMD due for Gauri",
    animalId: "a-001",
    due: "2025-09-10",
    severity: "medium",
  },
  {
    id: "al-2",
    type: "Sick",
    message: "Nandi flagged sick by caretaker",
    animalId: "a-002",
    severity: "high",
  },
];

export const scans: ScanLog[] = [
  { id: "s1", when: "2025-08-31T08:30:00Z", readerId: "HH-01", tagId: "RFID-0001", gate: "North" },
  { id: "s2", when: "2025-08-31T18:05:00Z", readerId: "GATE-02", tagId: "RFID-0002", gate: "East" },
];
