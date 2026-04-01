import { useState } from "react";

function ExpenseForm({ onAddExpense }) {
  const [amount, setAmount] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = () => {
    if (!amount || amount <= 0) {
      alert("Invalid amount");
      return;
    }

    if (!desc) {
      alert("Description required");
      return;
    }

    onAddExpense({
      amount: Number(amount),
      description: desc,
    });

    setAmount("");
    setDesc("");
  };

  return (
    <div className="card">
      <h3>Add Expense</h3>

      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <input
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default ExpenseForm;