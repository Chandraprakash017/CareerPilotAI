const getHealthStatus = (req, res) => {
  res.status(200).json({
    success: true,
    message: "CareerPilot AI API is running",
  });
};

module.exports = { getHealthStatus };