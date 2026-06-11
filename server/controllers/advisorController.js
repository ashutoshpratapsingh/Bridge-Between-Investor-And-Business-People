const Query = require("../models/Query");

const createQuery = async (req, res) => {
  try {
    const query = await Query.create(req.body);

    res.status(201).json(query);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getQueries = async (req, res) => {
  try {
    const queries = await Query.find();

    res.json(queries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addSolution = async (req, res) => {
  try {

    const { id } = req.params;

    const query = await Query.findByIdAndUpdate(
      id,
      {
        answer: req.body.answer,
        answeredBy: req.body.answeredBy,
      },
      { new: true }
    );

    res.json(query);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createQuery,
  getQueries,
  addSolution,
};