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
              borderRadius: "8px",
            }}
          >
            <h3>{p.name}</h3>
            <p>Platform: {p.platform}</p>
            <p>Difficulty: {p.difficulty}</p>
            <p>📅 {p.date}</p>

            <button onClick={() => onDelete(p.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}