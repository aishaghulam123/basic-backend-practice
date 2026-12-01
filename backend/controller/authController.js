import User from "../model/User.js";
import _token from "../utils/token.js";
import emailSender from "../utils/Email.js";
import jwt from "jsonwebtoken";

////////////////////////// SIGNUP
export const signup = async (req, res) => {
    try {
        // sirf yehi fields lein (req.body seedha create mein na dein)
        const { name, email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields!"
            });
        }

        const isExist = await User.findOne({ email });
        if (isExist) {
            return res.status(409).json({
                success: false,
                message: "User already exist"
            });
        }

        // password model ke pre-save se hash hoga
        const user = await User.create({ name, email, password });

        const token = _token(user, "1d");

        const userWithoutPassword = user.toObject();
        delete userWithoutPassword.password;

        res.status(201).json({
            success: true,
            message: "User created successfully!",
            token,
            user: userWithoutPassword
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: "Signup fail"
        });
    }
};

////////////////////////// LOGIN
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields!"
            });
        }

        const user = await User.findOne({ email });

        // email ya password galat, dono ka same message
        if (!user || !(await user.comparePswd(password))) {
            return res.status(401).json({
                success: false,
                message: "Invalid credential"
            });
        }

        const token = _token(user, "1d");

        const userWithoutPassword = user.toObject();
        delete userWithoutPassword.password;

        res.status(200).json({
            success: true,
            message: "User login successfully!",
            token,
            user: userWithoutPassword
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: "Login fail"
        });
    }
};

////////////////////////// FORGOT PASSWORD
export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // reset ke liye chota token (15 minute)
        const token = _token(user, "15m");

        const redirectURL = `${process.env.FRONTEND_URL}/reset-password/${token}`;

        await emailSender({
            to: user.email,
            subject: "Reset Password",
            html: `
            <div style="width: 80%; margin: 0 auto; text-align: center;">
                <h1>Reset Password</h1>
                <p>Password reset karne ke liye neeche link par click karein (15 minute valid).</p>
                <a href="${redirectURL}" target="_blank">Reset Password</a>
            </div>`
        });

        res.status(200).json({
            success: true,
            message: "Reset password link sent to your email"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: "Forgot password fail"
        });
    }
};

////////////////////////// RESET PASSWORD
export const resetPassword = async (req, res) => {
    try {
        const { password, token } = req.body;

        if (!password || !token) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields!"
            });
        }

        // token expire ya galat ho to yahan error aayega
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_TOKEN);
        } catch (err) {
            return res.status(400).json({
                success: false,
                message: "Reset link invalid or expired"
            });
        }

        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // naya password (pre-save hash karega)
        user.password = password;
        await user.save();

        res.status(200).json({
            success: true,
            message: "Password updated successfully!"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: "Reset password fail"
        });
    }
};

////////////////////////// USER PROFILE (middleware ke baad chalta hai)
export const userProfile = async (req, res) => {
    res.status(200).json({
        success: true,
        user: req.user
    });
};

////////////////////////// UPDATE PROFILE (name, email)
export const updateProfile = async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields!"
            });
        }

        // email kisi aur user ke paas to nahi
        const isExist = await User.findOne({ email, _id: { $ne: req.user._id } });
        if (isExist) {
            return res.status(409).json({
                success: false,
                message: "Email already in use"
            });
        }

        req.user.name = name;
        req.user.email = email;
        await req.user.save();

        res.status(200).json({
            success: true,
            message: "Profile updated successfully!",
            user: req.user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            message: "Update profile fail"
        });
    }
};
