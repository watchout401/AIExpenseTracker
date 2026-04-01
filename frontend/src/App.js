import { useState, useEffect } from "react";
import GoalInput from "./components/GoalInput";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

function App() {
  const [goal, setGoal] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [insight, setInsight] = useState("");

  const API = "http://127.0.0.1:5000";

  const fetchExpenses = async () => {
    const res = await fetch(`${API}/expenses`);
    const data = await res.json();
    setExpenses(data);
  };

  const fetchGoal = async () => {
    const res = await fetch(`${API}/goal`);
    const data = await res.json();
    setGoal(data.goal);
  };

  const handleGoal = async (goalValue) => {
    await fetch(`${API}/set-goal`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ goal: goalValue }),
    });
    setGoal(goalValue);
  };

  const addExpense = async (expense) => {
    await fetch(`${API}/add-expense`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(expense),
    });

    fetchExpenses();
  };

  const getInsights = async () => {
    const res = await fetch(`${API}/insights`);
    const data = await res.json();
    setInsight(data.message);
  };

  useEffect(() => {
    fetchExpenses();
    fetchGoal();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1 className="heading">AI Expense Tracker</h1>
      <h3 className="goal">Goal: ₹{goal || 0}</h3>

      <GoalInput onSaveGoal={handleGoal} />

      <ExpenseForm onAddExpense={addExpense} />

      <ExpenseList expenses={expenses} />

      <div style={{ marginTop: 20 }}>
        <h3>Insights</h3>
        <button onClick={getInsights}>Generate</button>
        <p>{insight}</p>
      </div>
    </div>
  );
}

export default App;
