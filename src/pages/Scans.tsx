import { useStore } from "@/store/useStore";
import Table from "@/components/Table";

export default function Scans() {
  const scans = useStore(s => s.scans);
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Tag Scanning Log</h2>
      <Table columns={["When", "Reader", "Tag", "Gate"]}>
        {scans.map(s => (
          <tr key={s.id} className="border-t border-slate-100 dark:border-slate-700">
            <td className="px-4 py-2">{s.when}</td>
            <td className="px-4 py-2">{s.readerId}</td>
            <td className="px-4 py-2">{s.tagId}</td>
            <td className="px-4 py-2">{s.gate ?? "-"}</td>
          </tr>
        ))}
      </Table>
    </div>
  );
}