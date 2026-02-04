const db = require("../config/db");

exports.getExams = (req, res) => {
  db.query("SELECT * FROM exams", (err, result) => {
    res.json(result);
  });
};

exports.addExam = (req, res) => {
  const { title, date } = req.body;

  db.query(
    "INSERT INTO exams(title,date) VALUES(?,?)",
    [title, date],
    () => res.json({ msg: "Exam Created ✅" })
  );
};
