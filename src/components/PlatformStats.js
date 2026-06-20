export default function PlatformStats({ problems }) {
  const leetcode = problems.filter(
    (p) => p.platform === "LeetCode"
  ).length;

  const codechef = problems.filter(
    (p) => p.platform === "CodeChef"
  ).length;

  const gfg = problems.filter(
    (p) => p.platform === "GFG"
  ).length;

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h2>Platform Analytics</h2>

      <p>🟡 LeetCode: {leetcode}</p>
      <p>🔵 CodeChef: {codechef}</p>
      <p>🟢 GFG: {gfg}</p>
    </div>
  );
}