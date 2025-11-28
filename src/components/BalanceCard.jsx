import React from "react";
import { motion } from "framer-motion";

export default function BalanceCard({ balance, income, expense }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-slate-800/80 border border-white/10 p-6 rounded-2xl shadow-xl backdrop-blur-sm"
    >
      <h2 className="text-xl font-semibold mb-3">Overview</h2>

      <div className="space-y-2">
        <p className="text-slate-300">
          Balance: <span className="text-white font-bold">{balance}</span>
        </p>
        <p className="text-green-400">
          Income: <span className="text-white font-bold">{income}</span>
        </p>
        <p className="text-red-400">
          Expense: <span className="text-white font-bold">{expense}</span>
        </p>
      </div>
    </motion.div>
  );
}
