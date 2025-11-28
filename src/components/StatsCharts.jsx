import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function StatsCharts({ transactions, income, expense }) {
  
  // Category totals for Pie chart
  const categoryTotals = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, cur) => {
      acc[cur.category] = (acc[cur.category] || 0) + cur.amount;
      return acc;
    }, {});

  const pieData = Object.entries(categoryTotals).map(([key, value]) => ({
    name: key,
    value,
  }));

  const COLORS = ["#60a5fa", "#f472b6", "#facc15", "#34d399", "#a78bfa", "#fb7185"];

  // Bar chart data (Income vs Expense)
  const barData = [
    { name: "Income", value: income },
    { name: "Expense", value: expense },
  ];

  return (
    <div className="mt-10 bg-slate-800/60 p-6 rounded-2xl border border-white/10 shadow-xl space-y-10">

      {/* Pie Chart */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Spending by Category</h2>
        <div style={{ width: "100%", height: 260 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={80}
                innerRadius={40}
                paddingAngle={4}
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar Chart */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Income vs Expense</h2>
        <div style={{ width: "100%", height: 260 }}>
          <ResponsiveContainer>
            <BarChart data={barData}>
              <XAxis dataKey="name" stroke="#ccc" />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
