export default function FilterBar({ setFilter }) {
  return (
    <div className="flex gap-2 mb-4">
      <select
        className="border p-2 rounded"
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="all">All Categories</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
        <option value="Other">Other</option>
      </select>
    </div>
  );
}
