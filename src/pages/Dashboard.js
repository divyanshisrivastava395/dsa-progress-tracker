import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import ProblemList from "../components/ProblemList";
import AddProblem from "./AddProblem";
import GoalTracker from "../components/GoalTracker";
import DifficultyChart from "../components/DifficultyChart";
import SearchBar from "../components/SearchBar";
import PlatformStats from "../components/PlatformStats";
import WeeklyChart from "../components/WeeklyChart";
import { problems as defaultProblems } from "../data/problem";
export default function Dashboard() {
  const [problems, setProblems] = useState([]);
const [search, setSearch] = useState("");
const [editingProblem, setEditingProblem] = useState(null);
const [selectedProblem, setSelectedProblem] = useState(null);
  useEffect(() => {
    const stored = localStorage.getItem("problems");
   if (stored) {
  setProblems(JSON.parse(stored));
} else {
  setProblems(defaultProblems);
}
  }, []);

  useEffect(() => {
    localStorage.setItem("problems", JSON.stringify(problems));
  }, [problems]);
 const addProblem = (problem) => {
  console.log("Adding problem:", problem);

  setProblems((prev) => [...prev, problem]);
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
const saveEditedProblem = () => {
  setProblems(
    problems.map((p) =>
      p.id === editingProblem.id ? editingProblem : p
    )
  );

  setEditingProblem(null);
};
console.log("Problems:", problems);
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
<StatsCard
  title="Total Solved"
  value={problems.length}
/>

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
      
      <WeeklyChart problems={problems} />
      <PlatformStats problems={problems} />
<GoalTracker solved={problems.length} />
<SearchBar search={search} setSearch={setSearch} />
<AddProblem onAdd={addProblem} />
<button
  onClick={() =>
    setProblems([
      ...problems,
      {
        id: Date.now(),
        name: "Test Problem",
        platform: "LeetCode",
        difficulty: "Easy",
        date: "2025-06-22",
      },
    ])
  }
>
  Add Test Problem
</button>
<h2 style={{ padding: "20px", color: "white" }}>
  Problems Count: {problems.length}
</h2>
  <ProblemList
       problems={filteredProblems} 
       onDelete={deleteProblem}
         onEdit={setEditingProblem}
onSelect={setSelectedProblem}

       />
       {selectedProblem && (
  <div
    style={{
      position: "fixed",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      background: "white",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 0 10px rgba(0,0,0,0.3)",
      zIndex: 1000,
    }}
  >
    <h2>📖 Problem Details</h2>

    <p>Name: {selectedProblem.name}</p>

    <p>Platform: {selectedProblem.platform}</p>

    <p>Difficulty: {selectedProblem.difficulty}</p>

    <p>Date: {selectedProblem.date}</p>
    

    <button
      onClick={() => setSelectedProblem(null)}
    >
      Close
    </button>
  </div>
)}
       
<DifficultyChart
  easy={easyCount}
  medium={mediumCount}
  hard={hardCount}
/>
   {editingProblem && (
  <div
    style={{
      position: "fixed",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      background: "white",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 0 10px rgba(0,0,0,0.3)",
      zIndex: 1000,
    }}
  >
    <h3>Edit Problem</h3>

    <input
      value={editingProblem.name}
      onChange={(e) =>
        setEditingProblem({
          ...editingProblem,
          name: e.target.value,
        })
      }
    />

    <br /><br />
<select
  value={editingProblem.difficulty}
  onChange={(e) =>
    setEditingProblem({
      ...editingProblem,
      difficulty: e.target.value,
    })
  }
>
  <option value="Easy">Easy</option>
  <option value="Medium">Medium</option>
  <option value="Hard">Hard</option>
</select>
    <button onClick={saveEditedProblem}>
  Save
</button>

    <button
      onClick={() => setEditingProblem(null)}
      style={{ marginLeft: "10px" }}
    >
      Close
    </button>
  </div>
)} 
      
    </div>
  </div>
);
}