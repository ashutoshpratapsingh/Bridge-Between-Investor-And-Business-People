const express = require("express");
const router = express.Router();

const {
  createProposal,
  getAllProposals,
} = require("../controllers/businessController");

router.post("/create", createProposal);
router.get("/all", getAllProposals);

module.exports = router;