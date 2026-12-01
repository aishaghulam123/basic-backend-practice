import { Link, useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { addToWishlist, removeFromWishlist, addToCart } from "../services/list";

export default function ArticleActions({ article }) {
  const { user, setUser } = useAuthContext();
  const navigate = useNavigate();

  // wishlist mein article ki id hai, cart mein { article, quantity } items hain
  const inWishlist = user?.wishlist?.includes(article._id);
  const inCart = user?.cart?.some((item) => item.article === article._id);

  /////////////////Wishlist///////////////////////
  const handleWishlist = async () => {
    if (!user) return navigate("/login"); // login zaroori
    try {
      const { data } = inWishlist
        ? await removeFromWishlist(article._id)
        : await addToWishlist(article._id);
      setUser({ ...user, wishlist: data.wishlist });
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  /////////////////Cart (yahan sirf add, remove/quantity cart page par)///////////////////////
  const handleCart = async () => {
    if (!user) return navigate("/login"); // login zaroori
    try {
      const { data } = await addToCart(article._id);
      setUser({ ...user, cart: data.cart });
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="actions">
      <button className="btn btn-small" onClick={handleWishlist}>
        {inWishlist ? "Remove from wishlist" : "Add to wishlist"}
      </button>
      {/* cart sirf paid article ke liye */}
      {article.isPaid &&
        (inCart ? (
          <Link className="btn btn-small" to="/cart">
            View in cart
          </Link>
        ) : (
          <button className="btn btn-small btn-solid" onClick={handleCart}>
            Add to cart
          </button>
        ))}
    </div>
  );
}
