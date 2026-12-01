import axios from "axios";
import { getToken } from "../utils/auth";

// sab users (sirf admin ka token chalega)
export const getAllUsers = () =>
  axios.get(`${import.meta.env.VITE_BASE_URL}/admin/users`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
