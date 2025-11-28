import React, { useState } from "react";
import { motion } from "framer-motion";

export default function AddTransactionModal({ isOpen, onClose, onAdd }) {
  const [type, setType] = useState("income");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");

  // ✔ Separate category lists
  const incomeCategories = [
    "Salary",
    "Freelancing",
    "Investments",
    "Business",
    "Bonus",
    "Other",
  ];

  const expenseCategories = [
    "Food",
    "Fuel",
    "Shopping",
    "Bills",
    "Travel",
    "Health",
    "Entertainment",
    "Other",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !amount || !date || !category) {
      alert("Please fill all fields");
      return;
    }

    const newTx = {
      id: Date.now().toString(),
      type,
      title,
      amount: Number(amount),
      date,
      category,
    };

    onAdd(newTx);

    // Reset form
    setTitle("");
    setAmount("");
    setDate("");
    setCategory("");

    onClose();
  };

  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="bg-white rounded-lg p-6 w-96 text-black"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
      >
        <h2 className="text-xl font-semibold mb-4 text-center">
          Add Transaction
        </h2>

        {/* TYPE SELECT (income / expense) */}
        <div className="flex gap-4 mb-4">
          <button
            className={`flex-1 py-2 rounded-lg font-semibold ${
              type === "income" ? "bg-green-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setType("income")}
          >
            Income
          </button>

          <button
            className={`flex-1 py-2 rounded-lg font-semibold ${
              type === "expense" ? "bg-red-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setType("expense")}
          >
            Expense
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* TITLE */}
          <input
            type="text"
            placeholder="Title (e.g., Salary, Food, Bonus)"
            className="w-full p-2 border rounded-lg"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          {/* AMOUNT */}
          <input
            type="number"
            placeholder="Amount"
            className="w-full p-2 border rounded-lg"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          {/* DATE */}
          <input
            type="date"
            className="w-full p-2 border rounded-lg"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          {/* CATEGORY */}
          <select
            className="w-full p-2 border rounded-lg"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Category</option>

            {(type === "income"
              ? incomeCategories
              : expenseCategories
            ).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold"
          >
            Add
          </button>
        </form>

        {/* CLOSE BUTTON */}
        <button
          className="mt-4 w-full text-center text-red-500 font-semibold"
          onClick={onClose}
        >
          Cancel
        </button>
      </motion.div>
    </motion.div>
  );
}
