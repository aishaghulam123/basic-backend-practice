import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { getWishlist, removeFromWishlist } from "../services/list";
import Cover from "../components/Cover";

export default function Wishlist() {
  const { user, setUser } = useAuthContext();
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState("");

  const loadWishlist = async () => {
    try {
      const { data } = await getWishlist();
      setArticles(data.articles);
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    loadWishlist();
  }, []);

  /////////////////Remove///////////////////////
  const handleRemove = async (id) => {
    try {
      const { data } = await removeFromWishlist(id);
      setUser({ ...user, wishlist: data.wishlist }); // Header ka count/button sahi rahe
      loadWishlist();
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="container">
      <h1>Wishlist</h1>
      {error && <p className="msg msg-error" role="alert">{error}</p>}

      {articles.length === 0 && !error && (
        <p>
          Nothing saved yet. Use "Add to wishlist" on any article, or <Link to="/">browse articles</Link>.
        </p>
      )}

      {articles.map((article) => (
        <div className="line" key={article._id}>
          <Link to={`/articles/${article._id}`} tabIndex={-1} aria-hidden="true">
            <Cover image={article.image} title={article.title} small />
          </Link>

          <div>
            <h2 className="line-title">
              <Link to={`/articles/${article._id}`}>{article.title}</Link>
            </h2>
            <p className="byline">By {article.author?.name}</p>
            <span className={article.isPaid ? "tag tag-paid" : "tag"}>
              {article.isPaid ? `Rs ${article.price}` : "Free"}
            </span>
          </div>

          <div className="line-end">
            <button className="link-btn link-btn-danger" onClick={() => handleRemove(article._id)}>
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
