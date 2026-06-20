export default function GoalTracker({ solved }) {
  const goal = 500;
  const progress = (solved / goal) * 100;

  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        margin: "20px",
        borderRadius: "12px",
        color: "white",
      }}
    >
      <h3>🎯 500 Problems Challenge</h3>

      <p>
        {solved} / {goal} Problems Solved
      </p>

      <div
        style={{
          width: "100%",
          background: "#334155",
          borderRadius: "10px",
          height: "20px",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            background: "#22c55e",
            height: "20px",
            borderRadius: "10px",
          }}
        />
      </div>

      <p>{progress.toFixed(1)}% Complete</p>
    </div>
  );
}