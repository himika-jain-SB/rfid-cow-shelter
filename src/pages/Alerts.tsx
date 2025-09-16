import { useStore } from "@/store/useStore";
import Table from "@/components/Table";

export default function Alerts() {
  const animals = useStore((s) => s.animals);
  const alerts = useStore((s) => s.alerts);

  // Auto-generated alerts for vaccinations, feeding, and isolation
  const autoAlerts = animals.flatMap((a) => {
    const alerts: { id: string; message: string; type: string; due?: string; severity?: string }[] = [];

    // Upcoming vaccinations
    a.vaccinations.forEach((v) => {
      if (v.dueDate) {
        alerts.push({
          id: `${a.id}-vac-${v.id}`,
          message: `Vaccination "${v.vaccine}" due for ${a.name ?? a.tagId}`,
          type: "VaccinationDue",
          due: v.dueDate,
          severity: "medium",
        });
      }
    });

    // Daily feeding check
    if (!a.feeding.some((f) => f.date === new Date().toISOString().slice(0, 10))) {
      alerts.push({
        id: `${a.id}-feeding`,
        message: `Feeding pending for ${a.name ?? a.tagId}`,
        type: "Feeding",
        severity: "high",
      });
    }

    // Isolation needed
    if (a.status === "Isolated") {
      alerts.push({
        id: `${a.id}-isolation`,
        message: `${a.name ?? a.tagId} needs isolation monitoring`,
        type: "Isolation",
        severity: "high",
      });
    }

    return alerts;
  });

  // Combine auto alerts with existing manual alerts
  const allAlerts = [...alerts, ...autoAlerts];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Alerts & Staff Reminders</h2>
      <Table columns={["Message", "Type", "Due/Status", "Severity"]}>
        {allAlerts.map((a) => (
          <tr key={a.id} className="border-t border-slate-100 dark:border-slate-700">
            <td className="px-4 py-2">{a.message}</td>
            <td className="px-4 py-2">{a.type}</td>
            <td className="px-4 py-2">{a.due ?? "-"}</td>
            <td className="px-4 py-2">{a.severity ?? "-"}</td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
