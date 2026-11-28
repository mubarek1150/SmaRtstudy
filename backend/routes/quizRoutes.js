const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getQuiz,
    submitQuiz
} = require("../controllers/quizController");

router.use(protect);

router.get("/", getQuiz);
router.post("/submit", submitQuiz);

module.exports = router;