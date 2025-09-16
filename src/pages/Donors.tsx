import { useStore } from "@/store/useStore";
import Table from "@/components/Table";
import { useState } from "react";

export default function Donors() {
  const donors = useStore((s) => s.donors);
  const animals = useStore((s) => s.animals);

  const [selectedDonor, setSelectedDonor] = useState<string | null>(null);

  const donorAnimals = selectedDonor
    ? animals.filter((a) =>
        donors.find((d) => d.id === selectedDonor)?.animalsSponsored.includes(a.id)
      )
    : [];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Donors & Sponsors</h2>

      {/* Donors Table */}
      <Table columns={["Name", "Animals Sponsored", "Total Donated (₹)", "Actions"]}>
        {donors.map((d) => (
          <tr key={d.id} className="border-t border-slate-100 dark:border-slate-700">
            <td className="px-4 py-2">{d.name}</td>
            <td className="px-4 py-2">{d.animalsSponsored.length}</td>
            <td className="px-4 py-2">{d.totalDonated.toLocaleString()}</td>
            <td className="px-4 py-2">
              <button
                className="btn btn-sm btn-primary"
                onClick={() => setSelectedDonor(d.id)}
              >
                View Sponsored Animals
              </button>
            </td>
          </tr>
        ))}
      </Table>

      {/* Sponsored Animals / Updates */}
      {selectedDonor && (
        <div>
          <h3 className="text-lg font-medium mt-4 mb-2">Sponsored Animal Updates</h3>
          {donorAnimals.length > 0 ? (
            <Table columns={["Animal", "Last Vaccination", "Last Health Event", "Status"]}>
              {donorAnimals.map((a) => {
                const lastVaccination = a.vaccinations[a.vaccinations.length - 1]?.vaccine ?? "-";
                const lastHealth = a.health[a.health.length - 1]?.type ?? "-";
                return (
                  <tr
                    key={a.id}
                    className="border-t border-slate-100 dark:border-slate-700"
                  >
                    <td className="px-4 py-2">{a.name ?? a.tagId}</td>
                    <td className="px-4 py-2">{lastVaccination}</td>
                    <td className="px-4 py-2">{lastHealth}</td>
                    <td className="px-4 py-2">{a.status ?? "Active"}</td>
                  </tr>
                );
              })}
            </Table>
          ) : (
            <p className="text-sm text-slate-500">No animals sponsored by this donor.</p>
          )}
        </div>
      )}

      {/* Optional: Donation usage tracking (dummy UI) */}
      {selectedDonor && (
        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h3 className="font-medium mb-2">Donation Usage</h3>
          <ul className="list-disc pl-5 text-sm">
            <li>₹5,000 used for vaccinations and medicines.</li>
            <li>₹3,000 used for feed and supplements.</li>
            <li>₹2,000 allocated for shelter maintenance.</li>
          </ul>
        </div>
      )}
    </div>
  );
}
