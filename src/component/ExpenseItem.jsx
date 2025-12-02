export default function ExpenseItem({ expense, onDelete, onEdit }) {
  return (
    <div className="flex justify-between items-center p-3 bg-gray-100 rounded mb-2">
      <div>
        <h3 className="font-semibold">{expense.title}</h3>
        <p className="text-sm text-gray-600">
          ₹{expense.amount} • {expense.category} • {expense.date}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(expense)}
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(expense.id)}
          className="px-3 py-1 bg-red-500 text-white rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
