import mongoose from "mongoose";
import bcrypt from "bcryptjs";

let userSchema = mongoose.Schema({
    name: String,
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8
    },
    // admin banane ke liye DB mein manually role "admin" karein (signup se nahi banta)
    role: {
        type: String,
        enum: ['admin', 'user'],
        default: 'user'
    },
    // article ids (Article collection ke reference)
    wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "Article" }],
    // cart mein har item ke saath quantity bhi hoti hai
    cart: [{
        _id: false,
        article: { type: mongoose.Schema.Types.ObjectId, ref: "Article" },
        quantity: { type: Number, default: 1, min: 1 }
    }]
}, { timestamps: true });

//////////// password hash (save se pehle, sirf jab password change ho)
userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 12);
});

//////////// password compare (login ke liye)
userSchema.methods.comparePswd = function (enteredPassword) {
    return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
