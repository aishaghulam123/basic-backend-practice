import axios from "axios";
import { getToken } from "../utils/auth";

const API = `${import.meta.env.VITE_BASE_URL}/user`;

// sab routes protected hain, token header zaroori
const auth = () => ({ headers: { Authorization: `Bearer ${getToken()}` } });

export const getWishlist = () => axios.get(`${API}/wishlist`, auth());
export const addToWishlist = (id) => axios.post(`${API}/wishlist/${id}`, {}, auth());
export const removeFromWishlist = (id) => axios.delete(`${API}/wishlist/${id}`, auth());

export const getCart = () => axios.get(`${API}/cart`, auth());
export const addToCart = (id) => axios.post(`${API}/cart/${id}`, {}, auth());
export const updateCartQuantity = (id, quantity) => axios.put(`${API}/cart/${id}`, { quantity }, auth());
export const removeFromCart = (id) => axios.delete(`${API}/cart/${id}`, auth());
