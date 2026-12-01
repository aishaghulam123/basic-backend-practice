import { useState } from "react";
import { getUser, setUser as saveUser } from "../../utils/auth";
import { useAuthContext } from "../../context/AuthContext";
import { updateProfileOnServer } from "../../services/auth";

export default function Profile() {
  const { setUser } = useAuthContext();
  const user = getUser();

  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /////////////////Update Profile///////////////////////
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      const updatedUser = await updateProfileOnServer(form);

      setUser(updatedUser); // context
      saveUser(updatedUser); // localStorage
      setMessage("Profile saved.");
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="form-wide">
      <h1>Profile</h1>
      {message && <p className="msg msg-ok" role="status">{message}</p>}
      {error && <p className="msg msg-error" role="alert">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input className="input" id="name" name="name" value={form.name} onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input className="input" id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
          <p className="hint">Account type: {user?.role}</p>
        </div>
        <button className="btn btn-solid" type="submit">Save changes</button>
      </form>
    </div>
  );
}
