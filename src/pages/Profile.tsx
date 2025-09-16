import { useStore } from "@/store/useStore";
import { useState } from "react";

export default function Profile() {
  const donors = useStore((s) => s.donors);
  const updateDonor = useStore((s) => s.updateDonor);
  const donor = donors.find((d) => d.name === "Dummy Donor");

  const [form, setForm] = useState({
    name: donor?.name ?? "",
    email: donor?.email ?? "",
    phone: donor?.phone ?? ""
  });

  const handleSave = () => {
    updateDonor(form);
    alert("Profile updated!");
  };

  return (
    <section className="p-6 bg-[var(--card)] rounded-xl shadow max-w-md">
      <h2 className="text-xl font-semibold mb-4">My Profile</h2>

      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input
            className="input mt-1"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            className="input mt-1"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Phone</label>
          <input
            className="input mt-1"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>

        <button className="btn-primary mt-4" onClick={handleSave}>
          Save Changes
        </button>
      </div>
    </section>
  );
}
