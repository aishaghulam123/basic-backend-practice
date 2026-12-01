import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDb from "./config/config.js";
import authRoutes from "./routes/authRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

const app = express();

/////////////// Middlewares
// image base64 text ban kar JSON mein aati hai, is liye limit 4mb
app.use(express.json({ limit: "4mb" }));
app.use(cors());

///////////// connect DB
app.use(async (req, res, next) => {
    try {
        await connectDb();
        next();
    } catch (error) {
        next(error);
    }
});

//////////// routes

//   http://localhost:5000/api/auth/signup
app.use("/api/auth", authRoutes);

//   http://localhost:5000/api/articles
app.use("/api/articles", articleRoutes);

//   http://localhost:5000/api/user/wishlist  |  /api/user/cart
app.use("/api/user", userRoutes);

//   http://localhost:5000/api/admin/users (sirf admin)
app.use("/api/admin", adminRoutes);

// local par server chalega, Vercel par nahi (wahan app export hoti hai)
if (!process.env.VERCEL) {
    app.listen(process.env.PORT || 5000, () =>
        console.log(`Server is running on port ${process.env.PORT || 5000}`)
    );
}

export default app;
