const InvestorProposal = require("../models/InvestorProposal");

const createInvestorProposal = async (req, res) => {
  try {
    const proposal = await InvestorProposal.create(req.body);

    res.status(201).json(proposal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllInvestorProposals = async (req, res) => {
  try {
    const proposals = await InvestorProposal.find();

    res.json(proposals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createInvestorProposal,
  getAllInvestorProposals,
};