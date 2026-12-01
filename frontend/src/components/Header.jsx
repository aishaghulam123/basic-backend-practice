import { Link, NavLink } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

export default function Header() {
  const { user } = useAuthContext();
  const dashboard = user?.role === "admin" ? "/admin/dashboard" : "/user/dashboard";

  return (
    <header className="masthead">
      <div className="masthead-inner">
        <Link to="/" className="brand">
          Articles
        </Link>

        <nav className="nav">
          <NavLink to="/" end>Browse</NavLink>

          {user ? (
            <>
              <NavLink to="/wishlist">Wishlist ({user.wishlist?.length || 0})</NavLink>
              <NavLink to="/cart">Cart ({user.cart?.length || 0})</NavLink>
              <NavLink className="btn btn-solid btn-small" to={dashboard}>Dashboard</NavLink>
            </>
          ) : (
            <>
              <NavLink to="/login">Log in</NavLink>
              <NavLink className="btn btn-solid btn-small" to="/signup">Create account</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
