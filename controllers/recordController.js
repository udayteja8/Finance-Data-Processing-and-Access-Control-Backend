const Record = require("../models/Record");

//create record
exports.createRecord = async (req, res) => {
  try {
    if (!req.body.amount || !req.body.type) {
      return res.status(400).json({ message: "Amount and type required" });
    }

    const record = await Record.create({
      ...req.body,
      createdBy: req.user.id
    });

    res.json(record);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

//get records with pagination + search + soft delete filter
exports.getRecords = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 5;

    const keyword = req.query.search
      ? {
          $or: [
            { category: { $regex: req.query.search, $options: "i" } },
            { notes: { $regex: req.query.search, $options: "i" } }
          ]
        }
      : {};

    const records = await Record.find({
      createdBy: req.user.id,
      isDeleted: false,
      ...keyword
    })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json(records);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

//soft delete
exports.deleteRecord = async (req, res) => {
  try {
    await Record.findByIdAndUpdate(req.params.id, { isDeleted: true });
    res.json({ message: "Record deleted (soft)" });
  } catch (err) {
    res.status(500).json(err.message);
  }
};