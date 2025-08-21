const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const userModel = require("../models/userModel");
const tokenBlacklist = new Set();
require("dotenv").config();

// Login Function: Handles user login
async function loginUser(req, res) {
    const { email, password } = req.body;

    try {
        const user = await userModel.getUserByEmail(email);

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        return res.json({ message: "Login successful", token });
    } catch (err) {
        res.status(500).json({ message: "Error logging in", error: err });
    }
}

// Secure User: Middleware to protect routes
async function secureUser(req, res) {
    try {
        let token = req.cookies.token;

        if (!token && req.headers.authorization) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({ message: "Not authenticated" });
        }

        if (tokenBlacklist.has(token)) {
            return res.status(401).json({
                message: "Token has been invalidated. Please log in again.",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.getUserById(decoded.id);

        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }

        res.json({
            message: "Access granted",
            user: { id: user.id, name: user.name, email: user.email },
        });
    } catch (error) {
        res.status(401).json({ message: "Invalid or expired token" });
    }
}

// Logout function: Invalidates the token
async function logoutUser(req, res) {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (token) {
        tokenBlacklist.add(token);
    }

    res.json({ message: "Logged out successfully" });
}

module.exports = {
    loginUser,
    secureUser,
    logoutUser,
};
