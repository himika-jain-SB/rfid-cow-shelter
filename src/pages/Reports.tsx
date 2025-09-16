import Card from "@/components/Card";
import { useStore } from "@/store/useStore";
import {
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function Reports() {
  const animals = useStore((s) => s.animals);

  // 1. Animal count by breed
  const byBreed = Object.values(
    animals.reduce((acc, a) => {
      const key = a.breed ?? "Unknown";
      acc[key] = acc[key] || { breed: key, count: 0 };
      acc[key].count += 1;
      return acc;
    }, {} as Record<string, { breed: string; count: number }>)
  );

  // 2. Vaccination due
  const vaccinationDue = animals.flatMap((a) =>
    a.vaccinations
      .filter((v) => v.dueDate)
      .map((v) => ({ animal: a.name ?? a.tagId, vaccine: v.vaccine, due: v.dueDate! }))
  );

  // 3. Mortality / Birth tracking
  const births = animals.flatMap((a) => a.health.filter((h) => h.type === "Birth"));
  const deaths = animals.flatMap((a) => a.health.filter((h) => h.type === "Death"));

  // 4. Health & Feeding compliance
  const totalAnimals = animals.length;
  const vaccinatedCount = animals.filter((a) => a.vaccinations.length > 0).length;
  const fedCount = animals.filter((a) => a.feeding.length > 0).length;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Reports & Analytics</h2>

      {/* Animal Count by Breed */}
      <Card title="Animal Count by Breed">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={byBreed}>
              <XAxis dataKey="breed" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Vaccination Due */}
      <Card title="Vaccination Due">
        <Table columns={["Animal", "Vaccine", "Due Date"]}>
          {vaccinationDue.map((v, i) => (
            <tr key={i} className="border-t border-slate-100 dark:border-slate-700">
              <td className="px-4 py-2">{v.animal}</td>
              <td className="px-4 py-2">{v.vaccine}</td>
              <td className="px-4 py-2">{v.due}</td>
            </tr>
          ))}
        </Table>
      </Card>

      {/* Mortality / Birth Rate */}
      <Card title="Mortality & Birth Rate">
        <p>Total Births: {births.length}</p>
        <p>Total Deaths: {deaths.length}</p>
        <p>Net Change: {births.length - deaths.length}</p>
      </Card>

      {/* Health & Feeding Compliance */}
      <Card title="Health & Feeding Compliance">
        <p>Animals Vaccinated: {vaccinatedCount} / {totalAnimals}</p>
        <p>Animals Fed: {fedCount} / {totalAnimals}</p>
        <p>Compliance Rate: {Math.round((fedCount / totalAnimals) * 100)}%</p>
      </Card>
    </div>
  );
}

// Note: Table component should be imported if used in Vaccination Due section
import Table from "@/components/Table";
