export type Gender = "Male" | "Female";
export type AlertType = "VaccinationDue" | "Sick" | "Feeding" | "Isolation" | "Info";

export interface VaccinationRecord {
  id: string;
  vaccine: string;
  date: string; // ISO
  dueDate?: string;
  vet?: string;
  notes?: string;
}

export interface HealthEvent {
  id: string;
  type: "Checkup" | "Illness" | "Treatment" | "Birth" | "Death";
  date: string;
  notes?: string;
}

export interface FeedingLog {
  id: string;
  date: string;
  ration: string;
  amountKg: number;
  special?: boolean;
}

export interface MovementLog {
  id: string;
  time: string; // ISO
  gate: string;
  direction: "IN" | "OUT";
  zone?: string;
}

export interface Animal {
  id: string;
  tagId: string;
  name?: string;
  breed?: string;
  dob?: string;
  gender?: Gender;
  weightKg?: number;
  fertilityStatus?: string;
  sponsoredBy?: string;
  status?: "Active" | "Isolated" | "Sick" | "Deceased";
  photoUrl?: string;
  vaccinations: VaccinationRecord[];
  health: HealthEvent[];
  feeding: FeedingLog[];
  movements: MovementLog[];
}

/* ----------------- NEW: Donations & Notifications ----------------- */

export interface Donation {
  id: string;
  donorId: string;         // link to donor
  amount: number;           // amount in ₹
  date: string;              // donation date
  purpose: string;           // reason
  receiptUrl?: string;       // optional receipt PDF
}

export interface Donor {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  animalsSponsored: string[]; // animal ids
  totalDonated: number;
  donations?: Donation[];     // ✅ NEW
}

export interface Alert {
  id: string;
  type: AlertType;
  message: string;
  animalId?: string;
  due?: string;
  severity?: "low" | "medium" | "high";
}

export interface ScanLog {
  id: string;
  when: string;
  readerId: string;
  tagId: string;
  gate?: string;
}

export interface User {
  id: string;
  name: string;
  role: "Admin" | "Vet" | "Caretaker" | "Donor";
}

/**
 * Notification used in topbar / admin UI.
 */
export interface AppNotification {
  id: string;
  type: "donation" | "info" | "system";
  message: string;
  donationId?: string;  // optional link to donation record
  createdAt: string;    // ISO
  read: boolean;
}
