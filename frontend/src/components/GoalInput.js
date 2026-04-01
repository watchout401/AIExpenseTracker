import { useState } from "react";

function GoalInput({ onSaveGoal }) {
  const [goal, setGoal] = useState("");

  const handleSubmit = () => {
    if (!goal || goal <= 0) {
      alert("Enter valid goal");
      return;
    }

    onSaveGoal(Number(goal));
    setGoal("");
  };

  return (
    <div className="card">
      <h3>Set Goal</h3>

      <input
        placeholder="Enter goal amount"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />

      <button onClick={handleSubmit}>Save Goal</button>
    </div>
  );
}

export default GoalInput;