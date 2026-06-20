export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search problems..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        padding: "10px",
        margin: "20px",
        width: "300px",
        borderRadius: "8px",
      }}
    />
  );
}