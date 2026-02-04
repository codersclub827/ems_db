const router = require("express").Router();
const { getStudents, addStudent, deleteStudent } = require("../controllers/studentController");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, getStudents);
router.post("/", auth, addStudent);
router.delete("/:id", auth, deleteStudent);

module.exports = router;
