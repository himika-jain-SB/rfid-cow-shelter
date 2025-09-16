import Stat from "@/components/Stat";
import Card from "@/components/Card";
import { useStore } from "@/store/useStore";
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

export default function Dashboard() {
  const animals = useStore(s => s.animals);
  const alerts = useStore(s => s.alerts);
  const donors = useStore(s => s.donors);

  const species = [
    { name: "Gir", value: animals.filter(a => a.breed === "Gir").length },
    { name: "Sahiwal", value: animals.filter(a => a.breed === "Sahiwal").length }
  ];

  const feedSeries = animals[0]?.feeding.slice(0,7).map((f, i) => ({ day: f.date, kg: f.amountKg })) ?? [];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Stat label="Total Animals" value={animals.length} />
        <Stat label="Active Alerts" value={alerts.length} />
        <Stat label="Donors" value={donors.length} />
        <Stat label="Sponsorship (₹)" value={donors.reduce((s,d)=>s+d.totalDonated,0).toLocaleString()} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card title="Breed Distribution">
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={species} dataKey="value" nameKey="name" outerRadius={90} label />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Feeding (Last 7 Logs)">
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={feedSeries}>
                <XAxis dataKey="day" hide />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="kg" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Recent Alerts">
          <ul className="space-y-2">
            {alerts.map(a => (
              <li key={a.id} className="flex items-center justify-between">
                <span className="text-sm">{a.message}</span>
                <span className="badge">{a.type}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}