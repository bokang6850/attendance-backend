const express = require("express");
const cors = require("cors");
const attendanceRoutes = require("./routes/attendanceRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Replaces body-parser

// Default route (for Render health check)
app.get("/", (req, res) => {
  res.send("✅ Attendance backend is running!");
});

// API routes
app.use("/api/attendance", attendanceRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
