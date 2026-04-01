function ExpenseList({ expenses }) {
  return (
    <div>
      <h3>Expenses</h3>
      {[...expenses].reverse().map((e) => (
        <div key={e.id} className="expense-card">
          ₹{e.amount} - {e.description}
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;