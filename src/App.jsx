import { useState, useEffect } from "react";
import axios from "axios";

import AddExpense from "./component/AddExpense";
import ExpenseList from "./component/ExpenseList";
import FilterBar from "./component/FilterBar";
import SortBar from "./component/SortBar";
import Navbar from "./component/Navbar";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("latest");
  const [darkMode, setDarkMode] = useState(false);

  // Fetch from backend
  const loadExpenses = async () => {
    const res = await axios.get("http://localhost:5000/expenses");
    setExpenses(res.data);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const addExpense = async (expense) => {
    await axios.post("http://localhost:5000/expenses", expense);
    loadExpenses();
  };

  const deleteExpense = async (id) => {
    await axios.delete(`http://localhost:5000/expenses/${id}`);
    loadExpenses();
  };

  const editExpense = async (expense) => {
    await axios.put(`http://localhost:5000/expenses/${expense.id}`, expense);
    loadExpenses();
  };

  return (
    <div className={darkMode ? "dark bg-gray-900 text-white" : ""}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="max-w-2xl mx-auto mt-6 p-4">
        <h1 className="text-3xl font-bold mb-4 text-center">Expense Tracker</h1>

        <AddExpense onAdd={addExpense} />
        <FilterBar setFilter={setFilter} />
        <SortBar setSort={setSort} />

        <ExpenseList
          expenses={expenses}
          onDelete={deleteExpense}
          onEdit={editExpense}
          filter={filter}
          sort={sort}
        />
      </div>
    </div>
  );
}
