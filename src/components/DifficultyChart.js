import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";

export default function DifficultyChart({
  easy,
  medium,
  hard
}) {
  const data = [
    { name: "Easy", value: easy },
    { name: "Medium", value: medium },
    { name: "Hard", value: hard },
  ];

  const COLORS = ["#22c55e", "#facc15", "#ef4444"];

  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        margin: "20px",
        borderRadius: "12px",
      }}
    >
      <h2 style={{ color: "white" }}>
        Difficulty Distribution
      </h2>

      <PieChart width={400} height={300}>
        <Pie
          data={data}
          dataKey="value"
          outerRadius={100}
          label
        >
          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={COLORS[index]}
            />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}