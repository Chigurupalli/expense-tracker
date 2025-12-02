export default function SortBar({ setSort }) {
  return (
    <div className="flex gap-2 mb-4">
      <select
        className="border p-2 rounded"
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="latest">Latest</option>
        <option value="low">Low → High</option>
        <option value="high">High → Low</option>
      </select>
    </div>
  );
}
