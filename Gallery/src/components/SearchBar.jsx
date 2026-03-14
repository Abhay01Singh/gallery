export default function SearchBar({ search, onSearch }) {
  return (
    <input
      type="text"
      placeholder="Search by author..."
      value={search}
      onChange={(e) => onSearch(e.target.value)}
      className="w-full p-3 border rounded mb-4"
    />
  );
}
