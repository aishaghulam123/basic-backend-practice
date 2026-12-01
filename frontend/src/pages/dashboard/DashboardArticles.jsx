import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUser } from "../../utils/auth";
import { getAllArticles, getMyArticles, deleteArticle } from "../../services/article";

export default function DashboardArticles() {
  const user = getUser();
  const isAdmin = user.role === "admin";
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState("");

  /////////////////Read///////////////////////
  const loadArticles = async () => {
    try {
      // admin ko sab articles, user ko sirf apne
      const { data } = isAdmin ? await getAllArticles() : await getMyArticles();
      setArticles(data.articles);
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    loadArticles();
  }, []);

  /////////////////Delete///////////////////////
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this article? This cannot be undone.")) return;
    try {
      await deleteArticle(id);
      loadArticles();
    } catch (error) {
      setError(error.response?.data?.message || error.message);
    }
  };

  return (
    <>
      <div className="page-head">
        <h1>{isAdmin ? "All articles" : "My articles"}</h1>
        <Link className="btn btn-solid" to="new">Write an article</Link>
      </div>

      {error && <p className="msg msg-error" role="alert">{error}</p>}
      {articles.length === 0 && !error && (
        <p>{isAdmin ? "No articles have been written yet." : "You haven't written anything yet."}</p>
      )}

      {articles.length > 0 && (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                {isAdmin && <th>Author</th>}
                <th>Price</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {articles.map((article) => (
                <tr key={article._id}>
                  <td>
                    <Link to={`/articles/${article._id}`}>{article.title}</Link>
                  </td>
                  {isAdmin && <td>{article.author?.name}</td>}
                  <td>
                    <span className={article.isPaid ? "tag tag-paid" : "tag"}>
                      {article.isPaid ? `Rs ${article.price}` : "Free"}
                    </span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <Link className="link-btn" to={`edit/${article._id}`}>Edit</Link>
                      <button className="link-btn link-btn-danger" onClick={() => handleDelete(article._id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
