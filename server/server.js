require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const businessRoutes = require("./routes/businessRoutes");
const investorRoutes = require("./routes/investorRoutes");
const bankerRoutes = require("./routes/bankerRoutes");
const advisorRoutes = require("./routes/advisorRoutes");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/business", businessRoutes);
app.use("/api/investor", investorRoutes);
app.use("/api/banker", bankerRoutes);
app.use("/api/advisor", advisorRoutes);

app.get("/", (req, res) => {
  res.send("Bridge Between Investor And Business People API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});