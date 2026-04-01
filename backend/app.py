from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# DB config
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///expenses.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

# Models
class Expense(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    amount = db.Column(db.Integer, nullable=False)
    description = db.Column(db.String(200), nullable=False)

class Goal(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    value = db.Column(db.Integer)

# Create DB
with app.app_context():
    db.create_all()

# Routes
@app.route("/")
def home():
    return "API Running"

#  Set Goal
@app.route("/set-goal", methods=["POST"])
def set_goal():
    data = request.json

    if not data.get("goal"):
        return jsonify({"error": "Invalid goal"}), 400

    Goal.query.delete()  # keep only one goal
    goal = Goal(value=data["goal"])
    db.session.add(goal)
    db.session.commit()

    return jsonify({"message": "Goal saved"})

# Add Expense
@app.route("/add-expense", methods=["POST"])
def add_expense():
    data = request.json

    if not data.get("amount") or not data.get("description"):
        return jsonify({"error": "Invalid data"}), 400

    expense = Expense(
        amount=data["amount"],
        description=data["description"]
    )

    db.session.add(expense)
    db.session.commit()

    return jsonify({"message": "Expense added"})

# Get Expenses
@app.route("/expenses", methods=["GET"])
def get_expenses():
    expenses = Expense.query.all()

    return jsonify([
        {
            "id": e.id,
            "amount": e.amount,
            "description": e.description
        }
        for e in expenses
    ])

# Insights
@app.route("/insights", methods=["GET"])
def get_insights():
    expenses = Expense.query.all()
    goal = Goal.query.first()

    total = sum(e.amount for e in expenses)
    goal_value = goal.value if goal else 0

    if total > goal_value:
        message = f"You overspent by ₹{total - goal_value}. Reduce discretionary expenses."
    elif total > goal_value * 0.8:
        message = "You're close to your limit. Be cautious with spending."
    else:
        message = "Great! You're managing your expenses well."
    return jsonify({
        "goal": goal_value,
        "total_spent": total,
        "message": message
    })

if __name__ == "__main__":
    app.run(debug=True)