const express = require("express");
const router = express.Router();

const {
  createLoan,
  getAllLoans,
} = require("../controllers/bankerController");

router.post("/create", createLoan);
router.get("/all", getAllLoans);

module.exports = router;