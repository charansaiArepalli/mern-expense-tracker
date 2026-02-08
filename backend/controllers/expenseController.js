const Expense = require("../models/Expense");
const mongoose = require("mongoose");


exports.addExpense = async (req, res) => {
  const expense = await Expense.create({
    userId: req.user,
    title: req.body.title,
    amount: req.body.amount,
    category: req.body.category,
    type: req.body.type
  });

  res.status(201).json(expense);
};


exports.getExpenses = async (req, res) => {
  const expenses = await Expense.find({ userId: req.user });
  res.json(expenses);
};


exports.getAnalytics = async (req, res) => {
  const analytics = await Expense.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(req.user)
      }
    },
    {
      $group: {
        _id: "$category",
        total: { $sum: "$amount" }
      }
    }
  ]);

  res.json(analytics);
};


exports.deleteExpense = async (req, res) => {
  await Expense.findOneAndDelete({
    _id: req.params.id,
    userId: req.user
  });

  res.json({ message: "Expense deleted" });
};
