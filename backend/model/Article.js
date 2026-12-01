import mongoose from "mongoose";

const articleSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 100
    },
    content: {
        type: String,
        required: true
    },
    // cloudinary image ka url, na ho to khali
    image: {
        type: String,
        default: ""
    },
    // cloudinary ki public id (image delete karne ke liye)
    imageId: {
        type: String,
        default: ""
    },
    // free ya paid article
    isPaid: {
        type: Boolean,
        default: false
    },
    // sirf paid article ki price (free ho to 0)
    price: {
        type: Number,
        default: 0,
        min: 0
    },
    // kis user ne likha (User collection ka _id)
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

const Article = mongoose.model("Article", articleSchema);

export default Article;
