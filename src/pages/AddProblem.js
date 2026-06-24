import { useState } from "react";

export default function AddProblem({ onAdd }) {
  const [name, setName] = useState("");
  const [platform, setPlatform] = useState("");
  const [date, setDate] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const handleSubmit = () => {
    if (!name) return;

    onAdd({
      id: Date.now(),
      name,
      platform,
      difficulty,
      date,
    });

    setName("");
    setPlatform("");
    setDifficulty("");
    setDate("");
  };

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h3>Add Problem</h3>

      <input
        type="text"
        placeholder="Problem Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
      >
        <option value="">Difficulty</option>
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>

      <select
        value={platform}
        onChange={(e) => setPlatform(e.target.value)}
      >
        <option value="">Platform</option>
        <option value="LeetCode">LeetCode</option>
        <option value="CodeChef">CodeChef</option>
        <option value="GFG">GFG</option>
      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Add
      </button>
      
    </div>
  );
}