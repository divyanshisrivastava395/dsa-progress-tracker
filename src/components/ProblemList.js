export default function ProblemList({ problems, onDelete }) {
  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h2>Problems</h2>

      {problems.length === 0 ? (
        <p>No problems added yet.</p>
      ) : (
        problems.map((p) => (
          <div
            key={p.id}
            style={{
              background: "#1e293b",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "10px",
            }}
          >
            <h3>{p.name}</h3>

            <p>💻 {p.platform}</p>

            <p>📊 {p.difficulty}</p>

            <p>📅 {p.date}</p>

            <button
              onClick={() => onDelete(p.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "8px 12px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              🗑 Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}