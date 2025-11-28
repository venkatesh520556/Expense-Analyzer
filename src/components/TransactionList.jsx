import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TransactionList({ transactions, onDelete }) {
  return (
    <div className="mt-8 bg-slate-800/60 p-6 rounded-2xl border border-white/10 shadow-xl backdrop-blur-sm">
      <h2 className="text-xl font-semibold mb-4">Transactions</h2>

      {transactions.length === 0 && (
        <p className="text-slate-400">No transactions yet. Add one!</p>
      )}

      <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2">
        <AnimatePresence>
          {transactions.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex justify-between items-center bg-slate-700/40 
                         p-4 rounded-xl border border-white/5"
            >
              <div>
                <p className="font-semibold">{t.title}</p>
                <p className="text-sm text-slate-400">
                  {new Date(t.date).toLocaleDateString()}
                </p>
              </div>

              <div className="flex items-center gap-5">
                <p
                  className={`font-bold ${
                    t.type === "income"
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"} {t.amount}
                </p>

                <button
                  onClick={() => onDelete(t.id)}
                  className="text-xs px-2 py-1 bg-red-500/20 hover:bg-red-500/40 rounded-md"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
