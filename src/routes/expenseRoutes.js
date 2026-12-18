const express = require("express");
const router = express.Router();
const {
    getExpenses,
    getExpenseSummary,
    createExpense,
    updateExpense,
    deleteExpense,
} = require("../controllers/expenseController");

const { protect } = require("../middleware/authMiddleware");

// All expense routes require authentication
router.use(protect);

router.get("/summary", getExpenseSummary);
router.route("/").get(getExpenses).post(createExpense);
router.route("/:id").patch(updateExpense).delete(deleteExpense);

module.exports = router;