const Loan = require("../models/Loan");

const createLoan = async (req, res) => {
  try {
    const loan = await Loan.create(req.body);

    res.status(201).json(loan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllLoans = async (req, res) => {
  try {
    const loans = await Loan.find();

    res.json(loans);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createLoan,
  getAllLoans,
};