const jwt = require("jsonwebtoken");
const User = require("../models/User");

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// @desc Register a new user
// @route POST /api/auth/register
// @access Public

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body || {};

        // Validate input types and values
        if ( typeof name !== "string" || typeof email !== "string" || typeof password !== "string") { 
            return res.status(400).json({ success: false, message: "Name, email, and password must be valid strings.", });
        }

        // clean input values
        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();

        // Validate empty values
        if (!cleanName || !cleanEmail || !password.trim()) {
            return res.status(400).json({ success: false, message: "Please provide name, email, and password", });
        }

        // Validate password length
        if (password.length < 6) {
            return res.status(400).json({ success: false, message: "Password must be at least 6 characters", });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(cleanEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address",
            });
        }

        // Check existing user
        const existingUser = await User.findOne({ email: cleanEmail });
        if (existingUser) {
            return res.status(409).json({ success: false, message: "User already exists with this email" });
        }

        // Create user
        const user = await User.create({ name: cleanName, email: cleanEmail, password });

        // Success response
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (error) {
        // Handle duplicate email race condition
        if (error.code === 11000) {
            return res.status(409).json({ success: false, message: "Email already registered", });
        }

        console.error("Registration Error:", error.message);

        return res.status(500).json({ success: false, message: "Internal server error", });
    }
};


// @desc Login user & return JWT
// @route POST /api/auth/login
// @access Public

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
            return res.status(400).json({ success: false, message: "Please Provide email and password" });
        }

        const cleanEmail = email.trim().toLowerCase();
        
        const user = await User.findOne({ email: cleanEmail, }).select("+password");

        if (!user || !(await user.matchPassword(password))) {
            return res.status(401).json({ success: false, message: "Invalid email or password" });
        }

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
            },
        });
    } catch (error) {
        console.error("Login Error:", error.message);

        res.status(500).json({ success: false, message: "Internal server error", });
    }
};

module.exports = { registerUser, loginUser };