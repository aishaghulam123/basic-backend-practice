import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import AuthLayout from "../components/AuthLayout";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  /////////////////Forgot Password///////////////////////
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/forgot-password`,
        { email },
      );
      setError("");
      setSent(true);
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  return (
    <AuthLayout
      title={sent ? "Check your email" : "Forgot password"}
      tone={2}
      heading="It happens."
      text="We will email you a link to choose a new password."
    >
      {sent ? (
        <p>We sent a reset link to {email}. It works for 15 minutes.</p>
      ) : (
        <>
          {error && <p className="msg msg-error" role="alert">{error}</p>}
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input className="input" id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <button className="btn btn-solid btn-block" type="submit">Send reset link</button>
          </form>
        </>
      )}

      <p className="aux"><Link to="/login">Back to log in</Link></p>
    </AuthLayout>
  );
}
