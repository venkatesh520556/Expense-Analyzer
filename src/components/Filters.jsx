import React from "react";

export default function Filters({ month, setMonth, type, setType, category, setCategory }) {
  const months = [
    "All",
    "01", "02", "03", "04", "05", "06",
    "07", "08", "09", "10", "11", "12"
  ];

  const categories = [
    "All",
    "Food",
    "Travel",
    "Shopping",
    "Bills",
    "Fuel",
    "Entertainment"
  ];

  return (
    <div className="bg-slate-800/60 p-4 rounded-2xl border border-white/10 shadow-xl mt-6 flex flex-col gap-4">

      {/* Row 1 — Month + Type */}
      <div className="flex gap-4">
        {/* Month Filter */}
        <select
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="flex-1 p-3 rounded-lg bg-slate-700"
        >
          <option value="All">All Months</option>
          {months.slice(1).map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        {/* Type Filter */}
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="flex-1 p-3 rounded-lg bg-slate-700"
        >
          <option value="All">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* Row 2 — Category */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="p-3 rounded-lg bg-slate-700"
      >
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

    </div>
  );
}
