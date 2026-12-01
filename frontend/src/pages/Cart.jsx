import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { getCart, updateCartQuantity, removeFromCart } from "../services/list";
import Cover from "../components/Cover";

export default function Cart() {
  const { user, setUser } = useAuthContext();
  const [items, setItems] = useState([]); // [{ article, quantity }]
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");

  const loadCart = async () => {
    try {
      const { data } = await getCart();
      setItems(data.items);
      setTotal(data.total);
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  /////////////////Quantity (+ / -)///////////////////////
  const handleQuantity = async (id, quantity) => {
    try {
      const { data } = await updateCartQuantity(id, quantity);
      setUser({ ...user, cart: data.cart });
      loadCart();
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  /////////////////Remove///////////////////////
  const handleRemove = async (id) => {
    try {
      const { data } = await removeFromCart(id);
      setUser({ ...user, cart: data.cart }); // Header ka count/button sahi rahe
      loadCart();
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  // kul kitni copies
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="container">
      <h1>Cart</h1>
      {error && <p className="msg msg-error" role="alert">{error}</p>}

      {items.length === 0 && !error && (
        <p>
          Your cart is empty. Paid articles you add will show up here. <Link to="/">Browse articles</Link>.
        </p>
      )}

      {items.length > 0 && (
        <div className="cart">
          <div>
            {items.map(({ article, quantity }) => (
              <div className="line" key={article._id}>
                <Link to={`/articles/${article._id}`} tabIndex={-1} aria-hidden="true">
                  <Cover image={article.image} title={article.title} small />
                </Link>

                <div>
                  <h2 className="line-title">
                    <Link to={`/articles/${article._id}`}>{article.title}</Link>
                  </h2>
                  <p className="byline">By {article.author?.name}</p>

                  <div className="qty-row">
                    <div className="stepper">
                      <button
                        aria-label="Decrease quantity"
                        disabled={quantity === 1}
                        onClick={() => handleQuantity(article._id, quantity - 1)}
                      >
                        &minus;
                      </button>
                      <span>{quantity}</span>
                      <button aria-label="Increase quantity" onClick={() => handleQuantity(article._id, quantity + 1)}>
                        +
                      </button>
                    </div>
                    <button className="link-btn link-btn-danger" onClick={() => handleRemove(article._id)}>
                      Remove
                    </button>
                  </div>
                </div>

                <div className="line-end">
                  <strong>Rs {article.price * quantity}</strong>
                  <p className="hint">Rs {article.price} each</p>
                </div>
              </div>
            ))}
          </div>

          <aside className="summary">
            <h2>Summary</h2>
            <p className="byline">
              {count} {count === 1 ? "copy" : "copies"} of {items.length} {items.length === 1 ? "article" : "articles"}
            </p>
            <div className="total">
              <span>Total</span>
              <span>Rs {total}</span>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
