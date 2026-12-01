import cloudinary from "../config/cloudinary.js";

// image ki limits
const MAX_SIZE = 2 * 1024 * 1024; // 2MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

// image base64 text ("data:image/png;base64,....") ki shakal mein aati hai
// galti ho to message wapis karta hai, sab theek ho to kuch nahi
export const checkImage = (image) => {
    const [header, data] = String(image).split(";base64,");
    const type = header.replace("data:", "");

    if (!data || !ALLOWED_TYPES.includes(type)) {
        return "Only jpg, png and webp images are allowed";
    }
    if (Buffer.from(data, "base64").length > MAX_SIZE) {
        return "Image must be less than 2MB";
    }
};

// cloudinary par upload, url aur public id wapis (id delete karne ke kaam aati hai)
export const uploadImage = async (image) => {
    const result = await cloudinary.uploader.upload(image, {
        folder: "articles",
        allowed_formats: ["jpg", "png", "webp"]
    });

    return { url: result.secure_url, id: result.public_id };
};

// cloudinary se image delete (id na ho ya fail ho to koi error nahi)
export const removeImage = (id) => {
    if (!id) return;
    cloudinary.uploader.destroy(id).catch(() => {});
};
