import { v2 as cloudinary } from "cloudinary";

// keys .env se aati hain (index.js mein dotenv pehle load hota hai)
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

export default cloudinary;
