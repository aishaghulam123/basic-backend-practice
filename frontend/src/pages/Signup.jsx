import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { setToken, setUser } from "../utils/auth";
import { useAuthContext } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";

export default function Signup() {
  const navigate = useNavigate();
  const { setUser: setContextUser } = useAuthContext();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /////////////////Signup///////////////////////
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/signup`,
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
      title="Create account"
      tone={1}
      heading="Read for free. Write when you want to."
      text="An account lets you save articles, buy paid ones and publish your own."
    >
      {error && <p className="msg msg-error" role="alert">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input className="input" id="name" name="name" autoComplete="name" value={form.name} onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input className="input" id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input className="input" id="password" name="password" type="password" autoComplete="new-password" value={form.password} onChange={handleChange} required minLength={8} />
          <p className="hint">At least 8 characters.</p>
        </div>
        <button className="btn btn-solid btn-block" type="submit">Create account</button>
      </form>

      <p className="aux">Already have an account? <Link to="/login">Log in</Link></p>
    </AuthLayout>
  );
}
