import Article from "../model/Article.js";
import User from "../model/User.js";
import { checkImage, uploadImage, removeImage } from "../utils/image.js";

// sirf article ka owner ya admin edit/delete kar sakta hai
const canModify = (article, user) =>
    user.role === "admin" || article.author.equals(user._id);

// validation: galti ho to message wapis karta hai, sab theek ho to kuch nahi
const validate = (title, content, isPaid, price, image) => {
    if (!title || !content) return "Missing required fields!";
    if (title.length < 3 || title.length > 100) return "Title must be 3 to 100 characters";
    if (isPaid && !(price > 0)) return "Price is required for paid article";
    if (image) return checkImage(image);
};

////////////////////////// CREATE
export const createArticle = async (req, res) => {
    let uploaded; // cloudinary par upload hui image

    try {
        const { title, content, price, image } = req.body;
        const isPaid = String(req.body.isPaid) === "true";

        const error = validate(title, content, isPaid, price, image);
        if (error) {
            return res.status(400).json({ success: false, message: error });
        }

        if (image) uploaded = await uploadImage(image);

        const article = await Article.create({
            title,
            content,
            image: uploaded?.url,
            imageId: uploaded?.id,
            isPaid,
            price: isPaid ? price : 0,
            author: req.user._id
        });

        res.status(201).json({
            success: true,
            message: "Article created successfully!",
            article
        });
    } catch (error) {
        removeImage(uploaded?.id); // article save na ho saka to image bhi hata do
        res.status(500).json({ success: false, error: error.message, message: "Create article fail" });
    }
};

////////////////////////// READ ALL (public)
export const getArticles = async (req, res) => {
    try {
        const articles = await Article.find()
            .populate("author", "name")
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, articles });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message, message: "Get articles fail" });
    }
};

////////////////////////// READ MY ARTICLES (login user ke apne)
export const getMyArticles = async (req, res) => {
    try {
        const articles = await Article.find({ author: req.user._id })
            .populate("author", "name")
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, articles });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message, message: "Get my articles fail" });
    }
};

////////////////////////// READ ONE (public)
export const getArticle = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id).populate("author", "name");

        if (!article) {
            return res.status(404).json({ success: false, message: "Article not found" });
        }

        res.status(200).json({ success: true, article });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message, message: "Get article fail" });
    }
};

////////////////////////// UPDATE
export const updateArticle = async (req, res) => {
    let uploaded; // nayi image (agar bheji ho)

    try {
        const article = await Article.findById(req.params.id);

        if (!article) {
            return res.status(404).json({ success: false, message: "Article not found" });
        }

        if (!canModify(article, req.user)) {
            return res.status(403).json({ success: false, message: "You can edit only your own article" });
        }

        // jo field nahi aayi uski purani value rahegi
        const title = req.body.title ?? article.title;
        const content = req.body.content ?? article.content;
        const isPaid = req.body.isPaid === undefined ? article.isPaid : String(req.body.isPaid) === "true";
        const price = req.body.price ?? article.price;
        const image = req.body.image;

        const error = validate(title, content, isPaid, price, image);
        if (error) {
            return res.status(400).json({ success: false, message: error });
        }

        article.title = title;
        article.content = content;
        article.isPaid = isPaid;
        article.price = isPaid ? price : 0;

        // nayi image aayi to upload karo, purani baad mein hatao
        const oldImageId = article.imageId;
        if (image) {
            uploaded = await uploadImage(image);
            article.image = uploaded.url;
            article.imageId = uploaded.id;
        }

        await article.save();
        if (uploaded) removeImage(oldImageId);

        res.status(200).json({
            success: true,
            message: "Article updated successfully!",
            article
        });
    } catch (error) {
        removeImage(uploaded?.id);
        res.status(500).json({ success: false, error: error.message, message: "Update article fail" });
    }
};

////////////////////////// DELETE
export const deleteArticle = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);

        if (!article) {
            return res.status(404).json({ success: false, message: "Article not found" });
        }

        if (!canModify(article, req.user)) {
            return res.status(403).json({ success: false, message: "You can delete only your own article" });
        }

        await article.deleteOne();
        removeImage(article.imageId);

        // sab users ki wishlist aur cart se bhi hata do
        await User.updateMany({}, { $pull: { wishlist: article._id, cart: { article: article._id } } });

        res.status(200).json({ success: true, message: "Article deleted successfully!" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message, message: "Delete article fail" });
    }
};
