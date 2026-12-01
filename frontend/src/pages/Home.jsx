import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { getAllArticles } from "../services/article";
import ArticleCard from "../components/ArticleCard";
import Cover from "../components/Cover";

export default function Home() {
  const { user } = useAuthContext();
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all"); // all | free | paid

  useEffect(() => {
    getAllArticles()
      .then(({ data }) => setArticles(data.articles))
      .catch((error) => setError(error.response?.data?.message || error.message));
  }, []);

  const dashboard = user?.role === "admin" ? "/admin/dashboard" : "/user/dashboard";

  // search (title ya author) aur free/paid filter
  const shown = articles.filter((article) => {
    const text = `${article.title} ${article.author?.name}`.toLowerCase();
    const matchSearch = text.includes(search.toLowerCase());
    const matchType = type === "all" || (type === "paid" ? article.isPaid : !article.isPaid);
    return matchSearch && matchType;
  });

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <h1>Short articles, free or paid.</h1>
            <p className="hero-lead">
              Read what other people have written, or publish your own and set the price.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-solid btn-large" to={user ? `${dashboard}/articles/new` : "/signup"}>
                Start writing
              </Link>
              <a className="btn btn-large" href="#articles">Browse articles</a>
            </div>
          </div>

          {/* sab se naye 3 articles ki covers */}
          {articles.length > 0 && (
            <div className="hero-covers">
              {articles.slice(0, 3).map((article) => (
                <Link key={article._id} to={`/articles/${article._id}`} aria-label={article.title}>
                  <Cover image={article.image} title={article.title} author={article.author?.name} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="container" id="articles">
        <div className="toolbar">
          <h2>All articles</h2>
          <input
            className="input search"
            type="search"
            placeholder="Search by title or author"
            aria-label="Search articles"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="toggle">
            {["all", "free", "paid"].map((option) => (
              <button
                key={option}
                className={type === option ? "on" : ""}
                aria-pressed={type === option}
                onClick={() => setType(option)}
              >
                {option === "all" ? "All" : option === "free" ? "Free" : "Paid"}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="msg msg-error" role="alert">{error}</p>}

        {articles.length === 0 && !error && (
          <p>
            No articles yet. {user && <Link to={`${dashboard}/articles/new`}>Write the first one.</Link>}
          </p>
        )}
        {articles.length > 0 && shown.length === 0 && <p>No articles match your search.</p>}

        <div className="shelf">
          {shown.map((article) => (
            <ArticleCard key={article._id} article={article} />
          ))}
        </div>
      </section>
    </>
  );
}
