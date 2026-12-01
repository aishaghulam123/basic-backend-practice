import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import AuthLayout from "../components/AuthLayout";

export default function ResetPassword() {
  const { token } = useParams(); // email wale link se token
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  /////////////////Reset Password///////////////////////
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password.length < 8) return setError("Use at least 8 characters.");
    if (password !== confirm) return setError("The two passwords don't match.");

    try {
      await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/reset-password`,
        { token, password },
      );
      setError("");
      setDone(true);
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  return (
    <AuthLayout
      title={done ? "Password updated" : "Set a new password"}
      tone={3}
      heading="Almost done."
      text="Pick a new password and you are back in."
    >
      {done ? (
        <>
          <p>You can now log in with your new password.</p>
          <p className="aux"><Link className="btn btn-solid" to="/login">Log in</Link></p>
        </>
      ) : (
        <>
          {error && <p className="msg msg-error" role="alert">{error}</p>}
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="password">New password</label>
              <input className="input" id="password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <p className="hint">At least 8 characters.</p>
            </div>
            <div className="field">
              <label htmlFor="confirm">Confirm new password</label>
              <input className="input" id="confirm" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
            </div>
            <button className="btn btn-solid btn-block" type="submit">Save new password</button>
          </form>
        </>
      )}
    </AuthLayout>
  );
}
