import axios from "axios";
import { getToken } from "../utils/auth";

const API = `${import.meta.env.VITE_BASE_URL}/articles`;

// protected routes ke liye token header
const auth = () => ({ headers: { Authorization: `Bearer ${getToken()}` } });

export const getAllArticles = () => axios.get(API);
export const getMyArticles = () => axios.get(`${API}/my`, auth());
export const getArticleById = (id) => axios.get(`${API}/${id}`);
export const createArticle = (data) => axios.post(API, data, auth());
export const updateArticle = (id, data) => axios.put(`${API}/${id}`, data, auth());
export const deleteArticle = (id) => axios.delete(`${API}/${id}`, auth());
