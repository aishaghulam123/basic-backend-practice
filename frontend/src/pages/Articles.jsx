import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllArticles } from "../services/article";

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllArticles()
      .then(({ data }) => setArticles(data.articles))
      .catch((error) => setError(error.response?.data?.message || error.message));
  }, []);

  return (
    <div>
      <h1>Articles</h1>
      <Link to="/">Home</Link>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {articles.length === 0 && <p>No articles yet.</p>}

      {articles.map((article) => (
        <div key={article._id}>
          <h3>
            <Link to={`/articles/${article._id}`}>{article.title}</Link>
          </h3>
          <p>By {article.author?.name}</p>
        </div>
      ))}
    </div>
  );
}
