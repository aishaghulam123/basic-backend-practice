import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getArticleById } from "../services/article";
import Cover from "../components/Cover";
import ArticleActions from "../components/ArticleActions";

export default function ArticleDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getArticleById(id)
      .then(({ data }) => setArticle(data.article))
      .catch((error) => setError(error.response?.data?.message || error.message));
  }, [id]);

  if (error) return <div className="container"><p className="msg msg-error" role="alert">{error}</p></div>;
  if (!article) return <p className="container">Loading...</p>;

  const date = new Date(article.createdAt).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="container">
      <Link className="back" to="/">Back to articles</Link>

      <div className="article">
        <div className="article-cover">
          <Cover image={article.image} title={article.title} author={article.author?.name} />
        </div>

        <div>
          <h1 className="article-title">{article.title}</h1>
          <p className="byline">
            By {article.author?.name}, {date}
          </p>
          <span className={article.isPaid ? "tag tag-paid" : "tag"}>
            {article.isPaid ? `Rs ${article.price}` : "Free"}
          </span>
          <ArticleActions article={article} />
          <div className="article-body">{article.content}</div>
        </div>
      </div>
    </div>
  );
}
