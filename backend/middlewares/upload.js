import multer from "multer";
import path from "path";

// image ki limits
const MAX_SIZE = 2 * 1024 * 1024; // 2MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

// image "uploads" folder mein save hogi (folder khud ban jata hai)
const storage = multer.diskStorage({
    destination: "uploads",
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}${path.extname(file.originalname).toLowerCase()}`);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: MAX_SIZE },
    fileFilter: (req, file, cb) => {
        if (!ALLOWED_TYPES.includes(file.mimetype)) {
            return cb(new Error("Only jpg, png, webp images are allowed"));
        }
        cb(null, true);
    }
}).single("image"); // form field ka naam: image

// multer ke error ko JSON mein wapis bhejne ke liye
export const uploadImage = (req, res, next) => {
    upload(req, res, (error) => {
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.code === "LIMIT_FILE_SIZE" ? "Image must be less than 2MB" : error.message
            });
        }
        next();
    });
};
