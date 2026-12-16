const mongoose = require("mongoose");
const Expense = require("../models/Expense");

//  @desc   Get all expenses for logged-in user
//  @route  Get /api/expenses
//  @access Private

const getExpenses = async (req, res) => {
    try {
        const expenses = (await Expense.find({ user: req.user._id })).sort({ date: -1 });
        
        return res.status(200).json({ success: true, count: expenses.length, data: expenses });
    } catch (error) {
        console.error("Get Expenses Error:", error.message);

        return res.status(500).json({ success: false, message: "Falied to retrieve expenses", });
    }
};

//  @desc   Create a new expense
//  @route  POST /api/expenses
//  @access Private

const createExpense = async (req, res) => {
    try {
        const { title, amount, category, date } = req.body || {};

        // Validate title
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({ success: false, message: "A valid expense title is required", });
        }

        // Validate amount
        if (amount === undefined || amount === null || amount === "" || !Number.isFinite(Number(amount)) || Number(amount) <= 0 ) {
            return res.status(400).json({ success: false, message: "Amount must be a valid number greater than 0", });
        }

        // Create expense
        const expense = await Expense.create({
            user: req.user._id,
            title: title.trim(),
            amount: Number(amount),
            category,
            date,
        });

        return res.status(201).json({ success: true, message: "Expense created successfully", date: expense });

    } catch (error) {
        console.error("Create Expense Error:", error.message);

        return res.status(400).json({ success: false, message: error.message });
    }
};

//  @desc   Update an expense
//  @route  PATCH   /api/expenses/:id
//  @access Private

const updateExpense = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate MongoDB ID
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid expense ID",
            });
        }

        // Whitelist editable fields
        const allowedFields = ["title", "amount", "category", "date"];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body && Object.hasOwn(req.body, field)) {
                updates[field] = req.body[field]; 
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ success: false, message: "No valid update fields provided", });
        }

        // Validate title
        if (Object.hasOwn(updates, "title") && (typeof updates.title !== "string" || !updates.title.trim())) {
            return res.status(400).json({ success: false, message: "Title cannot be empty", });
        }

        if (Object.hasOwn(updates, "title")) {
            updates.title = updates.title.trim();
        }

        // Validate amount
        if (Object.hasOwn(updates, "amount")) {
            if (updates.amount === null || updates.amount === "" || !Number.isFinite(Number(updates.amount)) || Number(updates.amount) <= 0) {
                return res.status(400).json({ success: false, message: "Amount must be greater than 0", });
            }

            updates.amount = Number(updates.amount);
        }

        // Find and update only the logged-In user's expense
        const expense = await Expense.findOneAndUpdate(
            { _id: id, user: req.user._id },
            updates,
            { new: true, runValidators: true }
        );

        if (!expense) {
            return res.status(404).json({ success: false, message: "Expense not found or unauthorized" });
        }

        return  res.status(200).json({ success: true, message: "Expense updates successfully" , data: expense });
    } catch (error) {
        console.error("Update Expense Error:", error.message);

        res.status(400).json({ success: false, message: error.message, });
    }
};

//  @desc   Delete an expense (only if owned by user)
//  @route  DELETE /api/expenses/:id
//  @access Private

const deleteExpense = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({ success: false, message: "Invalid expense ID", });
        }

        const expense = await Expense.findOneAndDelete({
            _id: id,
            user: req.user._id,
        });

        if (!expense) {
            return res.status(404).json({ success: false, message: "Expense not found or unauthorized" });
        }

        return res.status(200).json({ success: true, message: "Expense deleted successfully" });
    } catch (error) {
        console.error("Delete Expense Error:", error.message);

        res.status(400).json({ success:false, message: "Falied to delete expense", });
    }
};

module.exports = {
    getExpenses,
    createExpense,
    updateExpense,
    deleteExpense,
};