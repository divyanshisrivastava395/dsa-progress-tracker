export default function ProblemList({
  problems,
  onDelete,
  onEdit,
  onSelect,
})
 {
  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h2>Problems</h2>
<h1>Problems Count: {problems.length}</h1>
      {problems.length === 0 ? (
        <p>No problems added yet.</p>
      ) : (
        problems.map((p) => (
          <div
            key={p.id}
            onClick={() => onSelect(p)}
            style={{
              cursor: "pointer",
              background:
                p.difficulty === "Easy"
                  ? "#22c55e"
                  : p.difficulty === "Medium"
                  ? "#f59e0b"
                  : "#ef4444",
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
              onClick={(e) => {
                e.stopPropagation();
                onEdit(p);
              }}
              style={{
                marginRight: "10px",
              }}
            >
              ✏️ Edit
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(p.id);
              }}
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