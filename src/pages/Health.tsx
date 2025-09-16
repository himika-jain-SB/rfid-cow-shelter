import { useStore } from "@/store/useStore";
import Table from "@/components/Table";

export default function Health() {
  const animals = useStore((s) => s.animals);

  // Upcoming vaccinations or vet visits
  const upcomingVaccines = animals.flatMap((a) =>
    a.vaccinations
      .filter((v) => v.dueDate)
      .map((v) => ({
        animal: a.name ?? a.tagId,
        vaccine: v.vaccine,
        due: v.dueDate!,
      }))
  );

  // Medical history (Health Events)
  const medicalHistory = animals.flatMap((a) =>
    a.health.map((h) => ({
      animal: a.name ?? a.tagId,
      type: h.type,
      date: h.date,
      notes: h.notes,
    }))
  );

  // Disease & isolation tracking
  const diseaseIsolation = animals
    .filter((a) => a.status === "Sick" || a.status === "Isolated")
    .map((a) => ({
      animal: a.name ?? a.tagId,
      status: a.status,
      lastHealthEvent:
        a.health.length > 0 ? a.health[a.health.length - 1].type : "-",
    }));

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Health Management</h2>

      {/* Upcoming Vaccinations / Vet Alerts */}
      <div>
        <h3 className="text-lg font-medium mb-2">Upcoming Vaccinations / Vet Alerts</h3>
        <Table columns={["Animal", "Vaccine", "Due Date"]}>
          {upcomingVaccines.map((r, i) => (
            <tr key={i} className="border-t border-slate-100 dark:border-slate-700">
              <td className="px-4 py-2">{r.animal}</td>
              <td className="px-4 py-2">{r.vaccine}</td>
              <td className="px-4 py-2">{r.due}</td>
            </tr>
          ))}
        </Table>
      </div>

      {/* Medical History */}
      <div>
        <h3 className="text-lg font-medium mb-2">Medical History</h3>
        <Table columns={["Animal", "Type", "Date", "Notes"]}>
          {medicalHistory.map((h, i) => (
            <tr key={i} className="border-t border-slate-100 dark:border-slate-700">
              <td className="px-4 py-2">{h.animal}</td>
              <td className="px-4 py-2">{h.type}</td>
              <td className="px-4 py-2">{h.date}</td>
              <td className="px-4 py-2">{h.notes ?? "-"}</td>
            </tr>
          ))}
        </Table>
      </div>

      {/* Disease / Isolation Tracking */}
      <div>
        <h3 className="text-lg font-medium mb-2">Disease & Isolation Tracking</h3>
        <Table columns={["Animal", "Status", "Last Health Event"]}>
          {diseaseIsolation.map((d, i) => (
            <tr key={i} className="border-t border-slate-100 dark:border-slate-700">
              <td className="px-4 py-2">{d.animal}</td>
              <td className="px-4 py-2">{d.status}</td>
              <td className="px-4 py-2">{d.lastHealthEvent}</td>
            </tr>
          ))}
        </Table>
      </div>
    </div>
  );
}
