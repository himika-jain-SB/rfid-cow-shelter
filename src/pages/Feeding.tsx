import { useStore } from "@/store/useStore";
import Table from "@/components/Table";

export default function Feeding() {
  const animals = useStore((s) => s.animals);

  // Flatten feeding logs
  const feedLogs = animals.flatMap((a) =>
    a.feeding.map((f) => ({
      animal: a.name ?? a.tagId,
      ...f,
      special: f.special ?? false,
    }))
  );

  // Automated reminders (dummy: any special feeding today)
  const reminders = feedLogs.filter((f) => f.special);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Feeding Management</h2>

      {/* Automated reminders */}
      {reminders.length > 0 && (
        <div className="p-4 bg-yellow-100 dark:bg-yellow-900/40 rounded-lg">
          <h3 className="font-medium mb-2">Reminders for Special Diets</h3>
          <ul className="list-disc pl-5 text-sm">
            {reminders.map((r, i) => (
              <li key={i}>
                <strong>{r.animal}</strong> has a special diet ({r.ration}) today.
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Feeding Logs Table */}
      <Table columns={["Animal", "Date", "Ration", "Amount (kg)", "Special"]}>
        {feedLogs.map((r, i) => (
          <tr
            key={i}
            className={`border-t border-slate-100 dark:border-slate-700 ${
              r.special ? "bg-yellow-50 dark:bg-yellow-900/20" : ""
            }`}
          >
            <td className="px-4 py-2">{r.animal}</td>
            <td className="px-4 py-2">{r.date}</td>
            <td className="px-4 py-2">{r.ration}</td>
            <td className="px-4 py-2">{r.amountKg}</td>
            <td className="px-4 py-2">{r.special ? "Yes" : "No"}</td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
