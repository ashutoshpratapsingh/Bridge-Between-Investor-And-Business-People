const mongoose = require("mongoose");

const loanSchema = new mongoose.Schema(
{
  bankName: String,
  loanAmount: Number,
  interestRate: Number,
  eligibilityCriteria: String
},
{ timestamps: true }
);

module.exports = mongoose.model(
  "Loan",
  loanSchema
);