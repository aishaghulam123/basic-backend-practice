import jwt from "jsonwebtoken";
import User from "../model/User.js";

////////////////////////// PROTECT (login hona zaroori)
// header: Authorization: Bearer <token>
export const middlewareToProtect = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({ success: false, message: "Token not provided!" });
        }

        // token galat ya expire ho to seedha catch mein jayega
        const decoded = jwt.verify(token, process.env.JWT_TOKEN);

        const user = await User.findById(decoded.id).select("-password");
        if (!user) {
            return res.status(401).json({ success: false, message: "User not found!" });
        }

        req.user = user; // aage controller mein req.user milega
        next();
    } catch (error) {
        res.status(401).json({ success: false, message: "Invalid / Expired token!" });
    }
};

////////////////////////// AUTHORIZE (role check, e.g. authorize("admin"))
// hamesha middlewareToProtect ke baad lagayein
export const authorize = (role) => {
    return (req, res, next) => {
        if (req.user.role !== role) {
            return res.status(403).json({
                success: false,
                message: `Access denied. Only ${role}s are allowed.`
            });
        }
        next();
    };
};
