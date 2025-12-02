import { useState } from "react";

export default function AddExpense({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title || !amount || !date) return;

    onAdd({ title, amount: Number(amount), category, date });

    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate("");
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white dark:bg-gray-800 p-4 rounded shadow mb-4"
    >
      <input
        type="text"
        placeholder="Expense Title"
        className="w-full p-2 mb-2 border rounded"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        className="w-full p-2 mb-2 border rounded"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select
        className="w-full p-2 mb-2 border rounded"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Other</option>
      </select>

      <input
        type="date"
        className="w-full p-2 mb-2 border rounded"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button className="w-full bg-blue-600 text-white p-2 rounded">
        Add Expense
      </button>
    </form>
  );
}
