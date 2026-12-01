import { Router } from "express";
import {
    getWishlist,
    addToWishlist,
    removeFromWishlist,
    getCart,
    addToCart,
    updateCartQuantity,
    removeFromCart
} from "../controller/userController.js";
import { middlewareToProtect } from "../middlewares/authMiddleware.js";

const router = Router();

// is file ke sab routes ke liye login zaroori hai
router.use(middlewareToProtect);

router.get("/wishlist", getWishlist);
router.post("/wishlist/:articleId", addToWishlist);
router.delete("/wishlist/:articleId", removeFromWishlist);

router.get("/cart", getCart);
router.post("/cart/:articleId", addToCart);
router.put("/cart/:articleId", updateCartQuantity);
router.delete("/cart/:articleId", removeFromCart);

export default router;
