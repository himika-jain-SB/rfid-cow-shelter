// src/pages/DonorProfile.tsx
import { useStore } from "@/store/useStore";

export default function DonorProfile() {
  const donors = useStore((s) => s.donors);
  const donor = donors.find((d) => d.name === "Dummy Donor") || donors[0];

  if (!donor) {
    return <div className="p-6">No donor profile found.</div>;
  }

  return (
    <div className="p-6 bg-[var(--bg)] text-[var(--text)] min-h-screen">
      <h1 className="text-2xl font-bold mb-6">My Profile</h1>

      <div className="bg-[var(--card)] rounded-xl shadow p-6 border border-slate-200 dark:border-slate-700">
        <p className="mb-2"><strong>Name:</strong> {donor.name}</p>
        <p className="mb-2"><strong>Email:</strong> {donor.email ?? "N/A"}</p>
        <p className="mb-2"><strong>Total Donated:</strong> ₹{donor.totalDonated}</p>
        <p className="mb-2"><strong>Animals Sponsored:</strong></p>
        <ul className="list-disc list-inside">
          {donor.animalsSponsored.length ? (
            donor.animalsSponsored.map((a, i) => <li key={i}>{a}</li>)
          ) : (
            <li>None yet</li>
          )}
        </ul>
      </div>
    </div>
  );
}
