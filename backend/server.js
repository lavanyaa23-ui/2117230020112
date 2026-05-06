const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// DB connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "sivagi23",
  database: "notification_db"
});

db.connect(err => {
  if (err) console.log("DB error");
  else console.log("DB connected");
});

// API
app.get("/notifications", (req, res) => {
  const studentId = req.query.studentId;
const offset = (page - 1) * limit;
  db.query(
    "SELECT * FROM notifications WHERE student_id = ?",
    [studentId, parseInt(limit), parseInt(offset)],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});

app.patch("/notifications/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "UPDATE notifications SET is_read = true WHERE id = ?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Updated" });
    }
  );
});

app.listen(5000, () => console.log("Server running on 5000"));