export default function StatsCard({ title, value }) {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "10px",
        minWidth: "150px",
        color: "white"
      }}
    >
      <h3>{title}</h3>
      <h1>{value}</h1>
    </div>
  );
}
