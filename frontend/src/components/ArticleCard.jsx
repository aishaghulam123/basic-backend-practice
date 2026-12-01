import { Link } from "react-router-dom";
import Cover from "./Cover";
import ArticleActions from "./ArticleActions";

export default function ArticleCard({ article }) {
  return (
    <article className="book">
      <Link to={`/articles/${article._id}`} tabIndex={-1} aria-hidden="true">
        <Cover image={article.image} title={article.title} author={article.author?.name} />
      </Link>

      <h2 className="book-title">
        <Link to={`/articles/${article._id}`}>{article.title}</Link>
      </h2>
      <p className="byline">By {article.author?.name}</p>
      <span className={article.isPaid ? "tag tag-paid" : "tag"}>
        {article.isPaid ? `Rs ${article.price}` : "Free"}
      </span>

      <ArticleActions article={article} />
    </article>
  );
}
