const express = require("express");
const router = express.Router();
const db = require("../db");

// Create attendance
router.post("/", (req, res) => {
  const { employeeName, employeeID, date, status } = req.body;
  if (!employeeName || !employeeID || !status) {
    return res.status(400).json({ error: "employeeName, employeeID and status are required" });
  }
  const query = `INSERT INTO Attendance (employeeName, employeeID, date, status) VALUES (?, ?, ?, ?)`;
  db.run(query, [employeeName, employeeID, date, status], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, employeeName, employeeID, date, status });
  });
});

// Get all attendance (with optional search and date filter)
router.get("/", (req, res) => {
  const { q, date } = req.query;
  let base = "SELECT * FROM Attendance";
  const params = [];
  if (q && date) {
    base += " WHERE (employeeName LIKE ? OR employeeID LIKE ?) AND date = ?";
    params.push(`%${q}%`, `%${q}%`, date);
  } else if (q) {
    base += " WHERE employeeName LIKE ? OR employeeID LIKE ?";
    params.push(`%${q}%`, `%${q}%`);
  } else if (date) {
    base += " WHERE date = ?";
    params.push(date);
  }
  base += " ORDER BY date DESC, id DESC";
  db.all(base, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Delete by id
router.delete("/:id", (req, res) => {
  db.run("DELETE FROM Attendance WHERE id = ?", req.params.id, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

module.exports = router;
