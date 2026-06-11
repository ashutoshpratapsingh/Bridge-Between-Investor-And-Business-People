const express = require("express");
const router = express.Router();

const {
  createInvestorProposal,
  getAllInvestorProposals,
} = require("../controllers/investorController");

router.post("/create", createInvestorProposal);
router.get("/all", getAllInvestorProposals);

module.exports = router;