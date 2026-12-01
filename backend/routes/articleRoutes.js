import { Router } from "express";
import {
    createArticle,
    getArticles,
    getMyArticles,
    getArticle,
    updateArticle,
    deleteArticle
} from "../controller/articleController.js";
import { middlewareToProtect } from "../middlewares/authMiddleware.js";

const router = Router();

// public
router.get("/", getArticles);

// protected (/my hamesha /:id se pehle likhein, warna "my" ko id samajh lega)
router.get("/my", middlewareToProtect, getMyArticles);
router.post("/", middlewareToProtect, createArticle);

router.get("/:id", getArticle);
router.put("/:id", middlewareToProtect, updateArticle);
router.delete("/:id", middlewareToProtect, deleteArticle);

export default router;
