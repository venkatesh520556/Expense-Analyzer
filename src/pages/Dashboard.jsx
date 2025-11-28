import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

import BalanceCard from "../components/BalanceCard";
import TransactionList from "../components/TransactionList";
import AddTransactionModal from "../components/AddTransactionModal";
import StatsCharts from "../components/StatsCharts";
import Filters from "../components/Filters";

export default function Dashboard() {
  // Load saved data
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("expense-data");
    return saved ? JSON.parse(saved) : [];
  });

  // Filters
  const [monthFilter, setMonthFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [isModalOpen, setIsModalOpen] = useState(false);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("expense-data", JSON.stringify(transactions));
  }, [transactions]);

  // Filtered transactions
  const filteredTx = transactions.filter((t) => {
    const txMonth = t.date.slice(5, 7);
    return (
      (monthFilter === "All" || txMonth === monthFilter) &&
      (typeFilter === "All" || t.type === typeFilter) &&
      (categoryFilter === "All" || t.category === categoryFilter)
    );
  });

  // Totals
  const income = filteredTx
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = filteredTx
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  // Add transaction
  const addTransaction = (tx) => {
    setTransactions((prev) => [tx, ...prev]);
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    
    <div className="relative min-h-screen overflow-hidden bg-slate-900/40 backdrop-blur-xl text-white p-6">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
  {Array.from({ length: 30 }).map((_, i) => (
    <motion.div
      key={i}
      className="absolute bg-blue-400 rounded-full"
      style={{
        width: 12,
        height: 12,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
      }}
      animate={{
        y: [0, -40, 40, 0],
        x: [0, 30, -30, 0],
        opacity: [0.8, 0.4, 0.8],
      }}
      transition={{
        duration: 4 + Math.random() * 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  ))}
</div>
{/* 🌈 GRADIENT WAVES */}
<motion.div
  className="absolute inset-0 opacity-50"
  style={{
    background: `
      radial-gradient(circle at 20% 20%, rgba(0,150,255,0.35), transparent 60%),
      radial-gradient(circle at 80% 70%, rgba(140,0,255,0.35), transparent 60%)
    `,
  }}
  animate={{
    backgroundPosition: ["0% 0%", "20% 30%", "0% 0%"],
  }}
  transition={{
    duration: 18,
    repeat: Infinity,
    ease: "easeInOut",
  }}
/>
{/* ⚡ ELECTRIC SPARKS */}
{Array.from({ length: 25 }).map((_, i) => (
  <motion.div
    key={`spark-${i}`}
    className="absolute bg-yellow-300"
    style={{
      width: Math.random() * 4 + 2,      // thin spark line
      height: Math.random() * 40 + 20,   // 20–60px sparks
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      opacity: 0.9,
      rotate: Math.random() * 180,
    }}
    animate={{
      opacity: [0.9, 0.2, 0.9],
      y: [0, -20, 20, 0],
      x: [0, 10, -10, 0],
    }}
    transition={{
      duration: 0.8 + Math.random() * 0.8, // fast flicker
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
))}
{/* ⚡ ELECTRIC SPARKS */}
{Array.from({ length: 25 }).map((_, i) => (
  <motion.div
    key={`spark-${i}`}
    className="absolute bg-yellow-300"
    style={{
      width: Math.random() * 4 + 2,      // thin spark line
      height: Math.random() * 40 + 20,   // 20–60px sparks
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      opacity: 0.9,
      rotate: Math.random() * 180,
    }}
    animate={{
      opacity: [0.9, 0.2, 0.9],
      y: [0, -20, 20, 0],
      x: [0, 10, -10, 0],
    }}
    transition={{
      duration: 0.8 + Math.random() * 0.8, // fast flicker
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
))}
{/* ❄ Soft Winter Snowfall */}
{Array.from({ length: 35 }).map((_, i) => (
  <motion.div
    key={`snow-${i}`}
    className="absolute bg-white rounded-full shadow"
    style={{
      width: Math.random() * 6 + 4,   // 4–10px snow
      height: Math.random() * 6 + 4,
      left: `${Math.random() * 100}%`,
      top: "-20px",
    }}
    animate={{
      y: ["0%", "120%"],
      x: [0, (Math.random() - 0.5) * 40],
      opacity: [1, 0.7, 1],
    }}
    transition={{
      duration: 3 + Math.random() * 2,
      delay: Math.random() * 2,
      repeat: Infinity,
      ease: "linear",
    }}
  />
))}
{/* ❄ Soft Winter Snowfall (Clean + Premium) */}
{Array.from({ length: 40 }).map((_, i) => (
  <motion.div
    key={`snow-${i}`}
    className="absolute bg-white rounded-full shadow"
    style={{
      width: Math.random() * 6 + 4,    // 4–10px snowflakes
      height: Math.random() * 6 + 4,
      left: `${Math.random() * 100}%`,
      top: "-30px",
    }}
    animate={{
      y: ["0%", "130%"],
      x: [0, (Math.random() - 0.5) * 40], // slight left–right drift
      opacity: [1, 0.7, 1],
    }}
    transition={{
      duration: 3 + Math.random() * 2,
      delay: Math.random() * 2,
      repeat: Infinity,
      ease: "linear",
    }}
  />
))}
{/* 🌨🌨 HEAVY BLIZZARD SNOWSTORM */}
{Array.from({ length: 80 }).map((_, i) => (
  <motion.div
    key={`blizzard-${i}`}
    className="absolute bg-white rounded-full shadow-lg"
    style={{
      width: Math.random() * 8 + 4,      // 4–12px snow
      height: Math.random() * 8 + 4,
      left: `${Math.random() * 100}%`,
      top: "-40px",
    }}
    animate={{
      y: ["0%", "140%"],                 // falls down fast
      x: [0, (Math.random() - 0.5) * 120], // heavy wind drift
      opacity: [
        1,
        Math.random() * 0.6 + 0.3,
        1
      ],
    }}
    transition={{
      duration: 1.6 + Math.random() * 1.2, // fast storm
      delay: Math.random() * 1.5,
      repeat: Infinity,
      ease: "linear",
    }}
  />
))}
{/* 💨 Wind Gusts */}
{Array.from({ length: 12 }).map((_, i) => (
  <motion.div
    key={`wind-${i}`}
    className="absolute bg-white/40 rounded-full"
    style={{
      width: Math.random() * 250 + 150,
      height: Math.random() * 40 + 10,
      top: `${Math.random() * 100}%`,
      left: "-300px",
      filter: "blur(4px)",
    }}
    animate={{
      x: ["0%", "180%"],     // strong horizontal wind
      opacity: [0.1, 0.4, 0.1],
    }}
    transition={{
      duration: 2 + Math.random() * 1.2,
      delay: Math.random() * 1.5,
      repeat: Infinity,
      ease: "easeOut",
    }}
  />
))}



      {/* ========== ANIMATIONS (INSIDE DASHBOARD) ========== */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">

        {/* 🌟 Strong visible purple glow */}
        <motion.div
          className="absolute bg-purple-600/50 rounded-full blur-2xl"
          style={{ width: 350, height: 350, top: "20%", left: "10%" }}
          animate={{ x: [0, 80, -80, 0], y: [0, -50, 50, 0], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 12, repeat: Infinity }}
        />

        {/* 🌟 Extra bright blue glow */}
        <motion.div
          className="absolute bg-blue-500/50 rounded-full blur-2xl"
          style={{ width: 300, height: 300, top: "55%", left: "60%" }}
          animate={{ x: [0, -60, 60, 0], y: [0, 40, -40, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 14, repeat: Infinity }}
        />

        {/* ❄ STRONG VISIBLE SNOW (10px flakes, no blur) */}
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full shadow-xl"
            style={{
              width: 10,
              height: 10,
              left: `${Math.random() * 100}%`,
              top: "-30px",
            }}
            animate={{
              y: ["0%", "120%"],
              x: [0, (Math.random() - 0.5) * 100],
              opacity: [1, 0.9, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              delay: Math.random() * 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}

      </div>
      {/* ====== END OF ANIMATION ====== */}



      {/* ====== CONTENT ABOVE ANIMATION ====== */}
      <div className="relative z-10">

        {/* HEADER */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-6"
        >
          Expense Analyzer 
        </motion.h1>

        {/* BALANCE */}
        <div className="max-w-lg">
          <BalanceCard balance={balance} income={income} expense={expense} />
        </div>

        {/* FILTERS */}
        <Filters
          month={monthFilter}
          setMonth={setMonthFilter}
          type={typeFilter}
          setType={setTypeFilter}
          category={categoryFilter}
          setCategory={setCategoryFilter}
        />

        {/* CHARTS */}
        <StatsCharts
          transactions={filteredTx}
          income={income}
          expense={expense}
        />

        {/* LIST */}
        <TransactionList
          transactions={filteredTx}
          onDelete={deleteTransaction}
        />

        {/* ADD BUTTON */}
        <motion.button
          onClick={() => setIsModalOpen(true)}
          className="fixed bottom-8 right-8 bg-blue-600 p-5 rounded-full shadow-xl text-2xl"
          whileTap={{ scale: 0.9 }}
        >
          +
        </motion.button>

        {/* ADD MODAL */}
        <AddTransactionModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAdd={addTransaction}
        />

      </div>
    </div>
  );
}
