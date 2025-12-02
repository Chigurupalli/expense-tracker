export default function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="p-4 bg-gray-200 dark:bg-gray-800 flex justify-between">
      <h2 className="text-xl font-bold">Expense Tracker</h2>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="bg-blue-600 text-white px-3 py-1 rounded"
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </nav>
  );
}
