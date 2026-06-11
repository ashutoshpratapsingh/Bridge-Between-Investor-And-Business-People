const BusinessProposal = require("../models/BusinessProposal");

const createProposal = async (req, res) => {
  try {
    const proposal = await BusinessProposal.create(req.body);

    res.status(201).json(proposal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllProposals = async (req, res) => {
  try {
    const proposals = await BusinessProposal.find();

    res.json(proposals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProposal,
  getAllProposals,
};