import fs from "fs";
import path from "path";

// uploads folder se image file delete karna (file na ho to koi error nahi)
const removeImage = (filename) => {
    if (!filename) return;
    fs.unlink(path.join("uploads", filename), () => {});
};

export default removeImage;
