const mongoose = require("mongoose");
const Record = require("../models/Record");

//returns total income, expense and balance
exports.getSummary = async (req, res) => {
  try {
    //fetch all records of logged-in user
    const records = await Record.find({ createdBy: req.user.id });

    let income = 0;
    let expense = 0;

    //calculate totals
    records.forEach((record) => {
      if (record.type === "income") {
        income += record.amount;
      } else {
        expense += record.amount;
      }
    });

    res.json({
      income,
      expense,
      balance: income - expense
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//returns total amount grouped by category
exports.getCategoryTotals = async (req, res) => {
  try {
    const result = await Record.aggregate([
      {
        //match records of current user
        $match: {
          createdBy: new mongoose.Types.ObjectId(req.user.id)
        }
      },
      {
        //group by category
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      }
    ]);

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//returns total amount per month
exports.getMonthlyTrends = async (req, res) => {
  try {
    const result = await Record.aggregate([
      {
        //filter by user
        $match: {
          createdBy: new mongoose.Types.ObjectId(req.user.id)
        }
      },
      {
        //group by month
        $group: {
          _id: { $month: "$date" },
          total: { $sum: "$amount" }
        }
      },
      {
        //sort months ascending
        $sort: { _id: 1 }
      }
    ]);

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};