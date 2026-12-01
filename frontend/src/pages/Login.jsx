import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { setToken, setUser } from "../utils/auth";
import { useAuthContext } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";

export default function Login() {
  const navigate = useNavigate();
  const { setUser: setContextUser } = useAuthContext();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /////////////////Login///////////////////////
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/login`,
        form,
      );

      if (data.success) {
        setUser(data.user);
        setToken(data.token);
        setContextUser(data.user);
        // role ke mutabiq dashboard par bhejna
        navigate(data.user.role === "admin" ? "/admin/dashboard" : "/user/dashboard");
      }
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  return (
    <AuthLayout
      title="Log in"
      tone={0}
      heading="Welcome back."
      text="Your wishlist and cart are right where you left them."
    >
      {error && <p className="msg msg-error" role="alert">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input className="input" id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input className="input" id="password" name="password" type="password" autoComplete="current-password" value={form.password} onChange={handleChange} required />
        </div>
        <button className="btn btn-solid btn-block" type="submit">Log in</button>
      </form>

      <p className="aux"><Link to="/forgot-password">Forgot your password?</Link></p>
      <p className="aux">New here? <Link to="/signup">Create an account</Link></p>
    </AuthLayout>
  );
}
