import { useEffect, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import api from "../api/axios.js";
import StatCard from "../components/StatCard.jsx";

function Dashboard() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    api.get("/dashboard/summary").then((res) => setSummary(res.data));
  }, []);

  if (!summary) {
    return <p className="text-slate-300">Loading dashboard...</p>;
  }

  const riskData = [
    { name: "Low", value: summary.riskCounts.Low },
    { name: "Medium", value: summary.riskCounts.Medium },
    { name: "High", value: summary.riskCounts.High }
  ];

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Caregiver Dashboard</p>
        <h1 className="mt-3 text-4xl font-bold">Resident health intelligence</h1>
        <p className="mt-3 max-w-2xl text-slate-400">
          Monitor residents, care notes, alerts, and AI risk predictions from one dashboard.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <StatCard title="Total Residents" value={summary.totalResidents} subtitle="Registered elders" />
        <StatCard title="Care Notes" value={summary.totalCareNotes} subtitle="Total recorded notes" />
        <StatCard title="Open Alerts" value={summary.openAlerts} subtitle="Need caregiver attention" />
      </div>

      <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-xl font-bold">AI Risk Distribution</h2>
        <div className="mt-5 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={riskData} dataKey="value" nameKey="name" outerRadius={110} label>
                {riskData.map((_, index) => (
                  <Cell key={index} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
