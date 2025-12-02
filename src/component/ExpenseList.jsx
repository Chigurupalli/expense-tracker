
import ExpenseItem from "./ExpenseItem";
export default function ExpenseList({ expenses, onDelete, onEdit, filter, sort }) {
  let filtered = expenses;

  if (filter !== "all") {
    filtered = filtered.filter((exp) => exp.category === filter);
  }

  if (sort === "latest") {
    filtered = filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (sort === "oldest") {
    filtered = filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
  } else if (sort === "high") {
    filtered = filtered.sort((a, b) => b.amount - a.amount);
  } else if (sort === "low") {
    filtered = filtered.sort((a, b) => a.amount - b.amount);
  }

  return (
    <div className="mt-4 space-y-3">
      {filtered.map((exp) => (
        <div
          key={exp.id}
          className="p-4 border rounded-lg flex justify-between items-center"
        >
          <div>
            <p className="text-lg font-semibold">{exp.title}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              ₹{exp.amount} — {exp.category} — {exp.date}
            </p>
          </div>

          <div className="flex gap-2">
            {/* EDIT BUTTON */}
            <button
              onClick={() => onEdit(exp)}
              className="px-3 py-1 bg-blue-500 text-white rounded"
            >
              Edit
            </button>

            {/* DELETE BUTTON */}
            <button
              onClick={() => onDelete(exp.id)}
              className="px-3 py-1 bg-red-500 text-white rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}


