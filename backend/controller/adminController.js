import User from "../model/User.js";

////////////////////////// SAB USERS (sirf admin)
export const getAllUsers = async (req, res) => {
    try {
        // password, wishlist, cart nahi chahiye
        const users = await User.find()
            .select("-password -wishlist -cart")
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, users });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message, message: "Get users fail" });
    }
};
