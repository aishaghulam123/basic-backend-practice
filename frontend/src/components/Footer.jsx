import { Link } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

export default function Footer() {
  const { user } = useAuthContext();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <p className="footer-brand">Articles</p>
          <p className="byline">Short articles, free or paid.</p>
        </div>

        <nav className="footer-links">
          <Link to="/">Browse</Link>
          {user ? (
            <>
              <Link to="/wishlist">Wishlist</Link>
              <Link to="/cart">Cart</Link>
            </>
          ) : (
            <>
              <Link to="/login">Log in</Link>
              <Link to="/signup">Create account</Link>
            </>
          )}
        </nav>
      </div>
    </footer>
  );
}
