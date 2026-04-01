const API = "http://127.0.0.1:5000";

export const getExpenses = async () => {
  const res = await fetch(`${API}/expenses`);
  return res.json();
};

export const addExpense = async (data) => {
  await fetch(`${API}/add-expense`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data),
  });
};