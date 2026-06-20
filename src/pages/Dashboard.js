import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import ProblemList from "../components/ProblemList";
import AddProblem from "./AddProblem";
import GoalTracker from "../components/GoalTracker";
import DifficultyChart from "../components/DifficultyChart";
import SearchBar from "../components/SearchBar";
export default function Dashboard() {
  const [problems, setProblems] = useState([]);
const [search, setSearch] = useState("");
  useEffect(() => {
    const stored = localStorage.getItem("problems");
    if (stored) {
      setProblems(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("problems", JSON.stringify(problems));
  }, [problems]);
  const addProblem = (problem) => {
    setProblems([...problems, problem]);
  };
const easyCount = problems.filter(
  (p) => p.difficulty === "Easy"
).length;

const mediumCount = problems.filter(
  (p) => p.difficulty === "Medium"
).length;

const hardCount = problems.filter(
  (p) => p.difficulty === "Hard"
).length;
const filteredProblems = problems.filter((p) =>
  p.name.toLowerCase().includes(search.toLowerCase())
);
const deleteProblem = (id) => {
  setProblems(problems.filter((p) => p.id !== id));
};

  return (
  <div style={{ display: "flex" }}>
    <Sidebar />

    <div style={{ flex: 1 }}>
      <Navbar />

      <div
        style={{
          display: "flex",
          gap: "20px",
          padding: "20px",
          flexWrap: "wrap",
        }}
      >

        <StatsCard title="Total Solved" value={problems.length} />
<StatsCard title="Easy" value={easyCount} />
<StatsCard title="Medium" value={mediumCount} />
<StatsCard title="Hard" value={hardCount} />

        <StatsCard
          title="Easy"
          value={problems.filter((p) => p.difficulty === "Easy").length}
        />

        <StatsCard
          title="Medium"
          value={problems.filter((p) => p.difficulty === "Medium").length}
        />

        <StatsCard
          title="Hard"
          value={problems.filter((p) => p.difficulty === "Hard").length}
        />
      </div>
<GoalTracker solved={problems.length} />
<SearchBar search={search} setSearch={setSearch} />
<DifficultyChart
  easy={easyCount}
  medium={mediumCount}
  hard={hardCount}
/>
      <ProblemList
       problems={filteredProblems} 
       onDelete={deleteProblem}
       />
      <AddProblem onAdd={addProblem} />
    </div>
  </div>
);
}