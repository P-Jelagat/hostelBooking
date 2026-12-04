import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const generateToken = (id, role) => {
    return jwt.sign(
        { id, role },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
};

// REGISTER
export const register = async (req, res) => {
    try {
        const { name, email, registrationNumber, password, role, adminCode } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please fill in all required fields."
            });
        }

        const userRole = role === "admin" ? "admin" : "student";

        if (userRole === "admin" && adminCode !== process.env.ADMIN_REGISTRATION_CODE) {
            return res.status(403).json({
                message: "Invalid administrator registration code."
            });
        }

        if (userRole === "student" && !registrationNumber) {
            return res.status(400).json({
                message: "Registration number is required."
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must contain at least 6 characters."
            });
        }

        const existingEmail = await User.findOne({ email });

        if (existingEmail) {
            return res.status(400).json({
                message: "Email is already registered."
            });
        }

        if (userRole === "student") {
            const existingRegistration = await User.findOne({ registrationNumber });

            if (existingRegistration) {
                return res.status(400).json({
                    message: "Registration number already exists."
                });
            }
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            registrationNumber: userRole === "student" ? registrationNumber : undefined,
            password: hashedPassword,
            role: userRole
        });

        const token = generateToken(user._id, user.role);

        res.status(201).json({
            message: "Registration successful!",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// LOGIN
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const token = generateToken(user._id, user.role);

        res.json({
            message: "Login successful!",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};