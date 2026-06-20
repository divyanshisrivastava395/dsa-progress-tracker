export default function Sidebar() {
  return (
    <div
      style={{
        width: "220px",
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "20px",
      }}
    >
      <h2>DSA Tracker</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>🏠 Dashboard</li>
        <li>➕ Add Problem</li>
        <li>📊 Analytics</li>
        <li>🎯 Goals</li>
      </ul>
    </div>
  );
}