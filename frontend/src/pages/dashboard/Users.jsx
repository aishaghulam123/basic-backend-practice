import { useEffect, useState } from "react";
import { getAllUsers } from "../../services/admin";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllUsers()
      .then(({ data }) => setUsers(data.users))
      .catch((error) => setError(error.response?.data?.message || error.message));
  }, []);

  return (
    <>
      <div className="page-head">
        <h1>All users</h1>
        <p className="byline">{users.length} {users.length === 1 ? "user" : "users"}</p>
      </div>

      {error && <p className="msg msg-error" role="alert">{error}</p>}

      {users.length > 0 && (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={user.role === "admin" ? "tag tag-paid" : "tag"}>{user.role}</span>
                  </td>
                  <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
