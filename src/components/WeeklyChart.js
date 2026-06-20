import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

export default function WeeklyChart({ problems }) {
  const data = [
    { week: "Week 1", solved: problems.length }
  ];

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
        Weekly Progress
      </h2>

      <BarChart width={500} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="week" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="solved" />
      </BarChart>
    </div>
  );
}