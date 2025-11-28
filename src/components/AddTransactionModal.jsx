import React, { useState } from "react";
import { motion } from "framer-motion";
import { v4 as uuidv4 } from "uuid";

export default function AddTransactionModal({ isOpen, onClose, onAdd }) {
  const [type, setType] = useState("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount.trim()) return;

    const newTx = {
      id: uuidv4(),
      type,
      title,
      amount: Number(amount),
      category,
      date,
    };

    onAdd(newTx);
    onClose();

    // Reset form
    setType("expense");
    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate(new Date().toISOString().slice(0, 10));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
      {/* Modal (Bottom Sheet Style) */}
      <motion.div
        initial={{ y: 300, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
        className="bg-slate-800 w-full max-w-lg p-6 rounded-t-3xl"
      >
        <h2 className="text-xl font-bold mb-4">Add Transaction</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Type Selector */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setType("expense")}
              className={`flex-1 py-2 rounded-lg ${
                type === "expense" ? "bg-red-500" : "bg-slate-700"
              }`}
            >
              Expense
            </button>

            <button
              type="button"
              onClick={() => setType("income")}
              className={`flex-1 py-2 rounded-lg ${
                type === "income" ? "bg-green-500" : "bg-slate-700"
              }`}
            >
              Income
            </button>
          </div>

          <input
            type="text"
            placeholder="Title"
            className="w-full p-3 rounded-lg bg-slate-700 outline-none"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            className="w-full p-3 rounded-lg bg-slate-700 outline-none"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

          {/* Category */}
          <select
            className="w-full p-3 rounded-lg bg-slate-700 outline-none"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Fuel</option>
            <option>Entertainment</option>
          </select>

          {/* Date */}
          <input
            type="date"
            className="w-full p-3 rounded-lg bg-slate-700 outline-none"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <div className="flex justify-between mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-600 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 rounded-lg"
            >
              Add
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
