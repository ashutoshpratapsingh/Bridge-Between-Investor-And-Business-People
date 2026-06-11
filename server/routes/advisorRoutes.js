const express = require("express");
const router = express.Router();

const {
  createQuery,
  getQueries,
  addSolution,
} = require("../controllers/advisorController");

router.post("/create", createQuery);
router.get("/all", getQueries);
router.put("/solution/:id", addSolution);

module.exports = router;