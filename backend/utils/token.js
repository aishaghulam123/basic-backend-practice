import jwt from "jsonwebtoken";

// user aur expiry time (e.g. '1d', '15m') dein, token wapis milega
const token = (user, time) => {
    return jwt.sign(
        {
            id: user._id,
            role: user.role,
            email: user.email
        },
        process.env.JWT_TOKEN,
        { expiresIn: time }
    );
};

export default token;
