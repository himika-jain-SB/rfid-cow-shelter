import { useParams, Link } from "react-router-dom";
import { useStore } from "@/store/useStore";
import Card from "@/components/Card";
import Table from "@/components/Table";

export default function AnimalDetail() {
  const { id } = useParams();
  const animal = useStore((s) => s.animals.find((x) => x.id === id));

  if (!animal) return <div>Animal not found</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">{animal.name ?? animal.tagId}</h2>
        <Link to="/animals" className="btn">Back</Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Profile Information */}
        <Card title="Profile">
          <dl className="grid grid-cols-2 gap-y-2 text-sm">
            <dt className="text-slate-500">RFID</dt><dd>{animal.tagId}</dd>
            <dt className="text-slate-500">Name</dt><dd>{animal.name ?? "-"}</dd>
            <dt className="text-slate-500">Breed</dt><dd>{animal.breed ?? "-"}</dd>
            <dt className="text-slate-500">Gender</dt><dd>{animal.gender ?? "-"}</dd>
            <dt className="text-slate-500">DOB</dt><dd>{animal.dob ?? "-"}</dd>
            <dt className="text-slate-500">Weight</dt><dd>{animal.weightKg ?? "-"}</dd>
            <dt className="text-slate-500">Fertility</dt><dd>{animal.fertilityStatus ?? "-"}</dd>
            <dt className="text-slate-500">Sponsor</dt><dd>{animal.sponsoredBy ?? "-"}</dd>
            <dt className="text-slate-500">Life Events</dt>
            <dd>
              {animal.lifeEvents && animal.lifeEvents.length > 0 ? (
                <ul className="text-sm space-y-1">
                  {animal.lifeEvents.map((e) => (
                    <li key={e.id}>
                      <strong>{e.type}:</strong> {e.date} {e.notes ? `(${e.notes})` : ""}
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="text-slate-500">No life events recorded</span>
              )}
            </dd>
          </dl>
        </Card>

        {/* Medical & Vaccination Records */}
        <Card title="Medical & Vaccination Records">
          <Table columns={["Vaccine", "Date", "Due", "Vet"]}>
            {animal.vaccinations.map((v) => (
              <tr key={v.id} className="border-t border-slate-100 dark:border-slate-700">
                <td className="px-4 py-2">{v.vaccine}</td>
                <td className="px-4 py-2">{v.date}</td>
                <td className="px-4 py-2">{v.dueDate ?? "-"}</td>
                <td className="px-4 py-2">{v.vet ?? "-"}</td>
              </tr>
            ))}
          </Table>
        </Card>

        {/* Movement Tracking */}
        <Card title="Recent Movements">
          <Table columns={["Time", "Gate", "Direction", "Zone"]}>
            {animal.movements.map((m) => (
              <tr key={m.id} className="border-t border-slate-100 dark:border-slate-700">
                <td className="px-4 py-2">{m.time}</td>
                <td className="px-4 py-2">{m.gate}</td>
                <td className="px-4 py-2">{m.direction}</td>
                <td className="px-4 py-2">{m.zone ?? "-"}</td>
              </tr>
            ))}
          </Table>
        </Card>
      </div>
    </div>
  );
}
