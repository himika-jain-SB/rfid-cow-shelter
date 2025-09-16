import { create } from "zustand";
import { animals as a, donors as d, alerts as al, scans as sc } from "./mockData";
import { Animal, Donor, Alert, ScanLog, User, Donation, AppNotification } from "@/types";

interface State {
  animals: Animal[];
  donors: Donor[];
  alerts: Alert[];
  scans: ScanLog[];
  users: User[];

  donations: Donation[];
  notifications: AppNotification[];

  darkMode: boolean;
  toggleTheme: () => void;

  recordDonation: (donation: Donation) => void;
  addNotification: (n: AppNotification) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  getDonationById: (id: string) => Donation | undefined;
}

export const useStore = create<State>((set, get) => ({
  animals: a,
  alerts: al,
  scans: sc,

  users: [
    { id: "u1", name: "Admin", role: "Admin" },
    { id: "u2", name: "Dr. Rao", role: "Vet" },
    { id: "u3", name: "Meena", role: "Caretaker" },
  ],

  donors: [
    {
      id: "d1",
      name: "Dummy Donor",
      totalDonated: 12500,
      animalsSponsored: ["Cow A", "Cow B"],
      donations: [
        {
          id: "don1",
          donorId: "d1",
          amount: 5000,
          date: "2025-08-10",
          purpose: "Medical Supplies",
          receiptUrl: "/receipts/receipt1.pdf",
        },
        {
          id: "don2",
          donorId: "d1",
          amount: 3000,
          date: "2025-08-18",
          purpose: "Food & Fodder",
          receiptUrl: "/receipts/receipt2.pdf",
        },
        {
          id: "don3",
          donorId: "d1",
          amount: 4500,
          date: "2025-08-30",
          purpose: "Shelter Maintenance",
          receiptUrl: "/receipts/receipt3.pdf",
        },
      ],
    },
  ],

  donations: [
    {
      id: "don1",
      donorId: "d1",
      amount: 5000,
      date: "2025-08-10",
      purpose: "Medical Supplies",
      receiptUrl: "/receipts/receipt1.pdf",
    },
    {
      id: "don2",
      donorId: "d1",
      amount: 3000,
      date: "2025-08-18",
      purpose: "Food & Fodder",
      receiptUrl: "/receipts/receipt2.pdf",
    },
    {
      id: "don3",
      donorId: "d1",
      amount: 4500,
      date: "2025-08-30",
      purpose: "Shelter Maintenance",
      receiptUrl: "/receipts/receipt3.pdf",
    },
  ],

  notifications: [],

  darkMode: false,
  toggleTheme: () =>
    set((state) => {
      const newMode = !state.darkMode;
      document.documentElement.classList.toggle("dark", newMode);
      return { darkMode: newMode };
    }),

  recordDonation: (donation: Donation) =>
    set((state) => ({
      donations: [donation, ...state.donations],
      donors: state.donors.map((donor) =>
        donor.id === donation.donorId
          ? {
              ...donor,
              totalDonated: (donor.totalDonated || 0) + donation.amount,
              donations: donor.donations
                ? [donation, ...donor.donations]
                : [donation],
            }
          : donor
      ),
    })),

  addNotification: (n: AppNotification) =>
    set((state) => ({ notifications: [n, ...state.notifications] })),

  markNotificationRead: (id: string) =>
    set((state) => ({
      notifications: state.notifications.map((t) =>
        t.id === id ? { ...t, read: true } : t
      ),
    })),

  markAllNotificationsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    })),

  getDonationById: (id: string) => {
    const store = get();
    return store.donations.find((d) => d.id === id);
  },
}));
