import Card from "@/components/Card";
import Table from "@/components/Table";

export default function Security() {
  // Dummy data
  const cloudStatus = { lastSync: "2025-09-01 10:15", status: "Success" };
  const tamperLogs = [
    { id: "t1", action: "RFID tag altered", user: "Meena", date: "2025-08-30 14:20" },
    { id: "t2", action: "Weight entry modified", user: "Dr. Rao", date: "2025-08-29 11:45" },
  ];
  const manualOverrides = [
    { id: "m1", action: "Force move of Cow #115 to Shed 3", user: "Admin", date: "2025-08-30 09:00" },
    { id: "m2", action: "Reset vaccination status for Cow #102", user: "Vet", date: "2025-08-28 16:30" },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Security & Audit</h2>

      {/* Cloud Sync Status */}
      <Card title="Cloud Sync Status">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>Last Sync: {cloudStatus.lastSync}</div>
          <div>Status: <span className={cloudStatus.status === "Success" ? "text-green-600" : "text-red-600"}>{cloudStatus.status}</span></div>
        </div>
      </Card>

      {/* Tamper Logs */}
      <Card title="Tamper Logs">
        <Table columns={["Action", "User", "Date"]}>
          {tamperLogs.map(t => (
            <tr key={t.id} className="border-t border-slate-100 dark:border-slate-700">
              <td className="px-4 py-2">{t.action}</td>
              <td className="px-4 py-2">{t.user}</td>
              <td className="px-4 py-2">{t.date}</td>
            </tr>
          ))}
        </Table>
      </Card>

      {/* Manual Overrides */}
      <Card title="Manual Overrides">
        <Table columns={["Action", "User", "Date"]}>
          {manualOverrides.map(m => (
            <tr key={m.id} className="border-t border-slate-100 dark:border-slate-700">
              <td className="px-4 py-2">{m.action}</td>
              <td className="px-4 py-2">{m.user}</td>
              <td className="px-4 py-2">{m.date}</td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}
