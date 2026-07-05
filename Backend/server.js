const express = require("express");
const dotenv = require("dotenv");
const healthRoutes = require("./src/routes/healthRoutes");

dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/health", healthRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`CareerPilot AI server running on port ${PORT}`);
});