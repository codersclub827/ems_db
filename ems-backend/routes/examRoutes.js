const router = require("express").Router();
const { getExams, addExam } = require("../controllers/examController");

router.get("/", getExams);
router.post("/", addExam);

module.exports = router;
