import { useStore } from "@/store/useStore";
import Table from "@/components/Table";
import { Link } from "react-router-dom";

export default function Animals() {
  const animals = useStore((s) => s.animals);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Animal Profiles</h2>
      <Table
        columns={[
          "RFID ID",
          "Name",
          "Breed",
          "Gender",
          "DOB",
          "Weight (kg)",
          "Fertility",
          "Status",
          "Actions",
        ]}
      >
        {animals.map((a) => (
          <tr
            key={a.id}
            className="border-t border-slate-100 dark:border-slate-700"
          >
            <td className="px-4 py-2">{a.tagId}</td>
            <td className="px-4 py-2">{a.name ?? "-"}</td>
            <td className="px-4 py-2">{a.breed ?? "-"}</td>
            <td className="px-4 py-2">{a.gender ?? "-"}</td>
            <td className="px-4 py-2">{a.dob ?? "-"}</td>
            <td className="px-4 py-2">{a.weightKg ?? "-"}</td>
            <td className="px-4 py-2">{a.fertilityStatus ?? "-"}</td>
            <td className="px-4 py-2">
              <span className="badge">{a.status ?? "Active"}</span>
            </td>
            <td className="px-4 py-2">
              <Link to={`/animals/${a.id}`} className="btn btn-primary">
                View
              </Link>
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
