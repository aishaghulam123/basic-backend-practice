import { Link, NavLink, useNavigate } from "react-router-dom";
import { getUser, removeToken, removeUser } from "../../utils/auth";
import { useAuthContext } from "../../context/AuthContext";

const adminTabs = [
  { name: "Dashboard", path: "/admin/dashboard" },
  { name: "Users", path: "/admin/dashboard/users" },
  { name: "Articles", path: "/admin/dashboard/articles" },
  { name: "Profile", path: "/admin/dashboard/profile" },
];

const userTabs = [
  { name: "Dashboard", path: "/user/dashboard" },
  { name: "My articles", path: "/user/dashboard/articles" },
  { name: "Profile", path: "/user/dashboard/profile" },
  { name: "Settings", path: "/user/dashboard/settings" },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const { setUser } = useAuthContext();
  const user = getUser();
  const isAdmin = user?.role === "admin";

  // role ke mutabiq tabs
  const tabs = isAdmin ? adminTabs : userTabs;

  /////////////////Logout///////////////////////
  const handleLogout = () => {
    removeUser();
    removeToken();
    setUser(null);
    navigate("/login");
  };

  return (
    <aside className="side">
      <div className="side-head">
        <Link to="/">Back to home</Link>
        <p className="side-title">{isAdmin ? "Admin" : "My account"}</p>
        <p className="side-user">{user?.name || user?.email}</p>
      </div>

      <nav>
        {tabs.map((tab) => (
          <NavLink key={tab.path} to={tab.path} end>
            {tab.name}
          </NavLink>
        ))}
      </nav>

      <div className="side-foot">
        <button className="btn btn-small" onClick={handleLogout}>Log out</button>
      </div>
    </aside>
  );
};

export default Sidebar;
