const db = require("../config/db");

exports.getStudents = (req, res) => {
  db.query("SELECT * FROM students", (err, result) => {
    res.json(result);
  });
};

exports.addStudent = (req, res) => {
  const { name, course } = req.body;

  db.query(
    "INSERT INTO students(name,course) VALUES(?,?)",
    [name, course],
    () => res.json({ msg: "Student Added ✅" })
  );
};

exports.deleteStudent = (req, res) => {
  db.query("DELETE FROM students WHERE id=?", [req.params.id], () => {
    res.json({ msg: "Deleted" });
  });
};
