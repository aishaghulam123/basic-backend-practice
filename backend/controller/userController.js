import User from "../model/User.js";
import Article from "../model/Article.js";

// wishlist / cart mein article ke saath author ka naam bhi chahiye
const withAuthor = (field) => ({
    path: field,
    populate: { path: "author", select: "name" }
});

////////////////////////// WISHLIST
export const getWishlist = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate(withAuthor("wishlist"));

        res.status(200).json({ success: true, articles: user.wishlist });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message, message: "Get wishlist fail" });
    }
};

export const addToWishlist = async (req, res) => {
    try {
        const article = await Article.findById(req.params.articleId);
        if (!article) {
            return res.status(404).json({ success: false, message: "Article not found" });
        }

        // $addToSet: pehle se ho to dobara add nahi hota
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { $addToSet: { wishlist: article._id } },
            { new: true }
        );

        res.status(200).json({ success: true, message: "Added to wishlist", wishlist: user.wishlist });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message, message: "Add to wishlist fail" });
    }
};

export const removeFromWishlist = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { $pull: { wishlist: req.params.articleId } },
            { new: true }
        );

        res.status(200).json({ success: true, message: "Removed from wishlist", wishlist: user.wishlist });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message, message: "Remove from wishlist fail" });
    }
};

////////////////////////// CART
export const getCart = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate(withAuthor("cart.article"));

        // total = har article ki price x quantity
        const total = user.cart.reduce((sum, item) => sum + item.article.price * item.quantity, 0);

        res.status(200).json({ success: true, items: user.cart, total });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message, message: "Get cart fail" });
    }
};

export const addToCart = async (req, res) => {
    try {
        const article = await Article.findById(req.params.articleId);
        if (!article) {
            return res.status(404).json({ success: false, message: "Article not found" });
        }

        // cart mein sirf paid article aa sakta hai
        if (!article.isPaid) {
            return res.status(400).json({ success: false, message: "Only paid articles can be added to cart" });
        }

        // pehle se cart mein ho to dobara add nahi hota (quantity cart page se badlegi)
        const inCart = req.user.cart.some((item) => item.article.equals(article._id));
        if (!inCart) {
            req.user.cart.push({ article: article._id });
            await req.user.save();
        }

        res.status(200).json({ success: true, message: "Added to cart", cart: req.user.cart });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message, message: "Add to cart fail" });
    }
};

export const updateCartQuantity = async (req, res) => {
    try {
        const quantity = Number(req.body.quantity);

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({ success: false, message: "Quantity must be 1 or more" });
        }

        // cart ke us article ki quantity badlo ("cart.$" = jo item match hua)
        const user = await User.findOneAndUpdate(
            { _id: req.user._id, "cart.article": req.params.articleId },
            { $set: { "cart.$.quantity": quantity } },
            { new: true }
        );

        if (!user) {
            return res.status(404).json({ success: false, message: "Article not in cart" });
        }

        res.status(200).json({ success: true, message: "Quantity updated", cart: user.cart });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message, message: "Update quantity fail" });
    }
};

export const removeFromCart = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { $pull: { cart: { article: req.params.articleId } } },
            { new: true }
        );

        res.status(200).json({ success: true, message: "Removed from cart", cart: user.cart });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message, message: "Remove from cart fail" });
    }
};
