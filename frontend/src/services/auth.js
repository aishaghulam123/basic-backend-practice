import axios from "axios";
import { getToken } from "../utils/auth";

// token ke saath server se user ka data mangwata hai
export const fetchUserFromServer = async () => {
  const token = getToken();
  if (!token) return null;

  const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/auth/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data.user;
};

// profile (name, email) update
export const updateProfileOnServer = async (form) => {
  const res = await axios.put(`${import.meta.env.VITE_BASE_URL}/auth/profile`, form, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });

  return res.data.user;
};
