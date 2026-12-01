import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUser } from "../../utils/auth";
import { getAllUsers } from "../../services/admin";
import { getAllArticles } from "../../services/article";

// dashboard ka pehla page: kaam ke shortcuts
export default function Overview() {
  const user = getUser();
  const isAdmin = user?.role === "admin";
  const base = isAdmin ? "/admin/dashboard" : "/user/dashboard";
  const [counts, setCounts] = useState({ users: null, articles: null });

  // admin ko tiles par users aur articles ki ginti dikhani hai
  useEffect(() => {
    if (!isAdmin) return;
    Promise.all([getAllUsers(), getAllArticles()])
      .then(([users, articles]) =>
        setCounts({ users: users.data.users.length, articles: articles.data.articles.length }),
      )
      .catch(() => {});
  }, [isAdmin]);

  const count = (n, word) => (n === null ? null : `${n} ${word}${n === 1 ? "" : "s"}`);

  const tiles = isAdmin
    ? [
        { to: `${base}/users`, title: "All users", text: count(counts.users, "user") || "See every account.", tone: 3 },
        { to: `${base}/articles`, title: "All articles", text: count(counts.articles, "article") || "Review, edit or remove any article.", tone: 1 },
        { to: `${base}/articles/new`, title: "Write an article", text: "Publish something new.", tone: 0 },
        { to: `${base}/profile`, title: "Profile", text: "Change your name or email.", tone: 2 },
      ]
    : [
        { to: `${base}/articles/new`, title: "Write an article", text: "Publish something new.", tone: 0 },
        { to: `${base}/articles`, title: "My articles", text: "Edit or delete what you have published.", tone: 1 },
        { to: `${base}/profile`, title: "Profile", text: "Change your name or email.", tone: 2 },
        { to: "/wishlist", title: "Wishlist", text: "Articles you saved for later.", tone: 3 },
      ];

  return (
    <>
      <h1>Hello, {user?.name || user?.email}.</h1>

      <div className="tiles">
        {tiles.map((tile) => (
          <Link key={tile.to} to={tile.to} className={`tile tone-${tile.tone}`}>
            <span className="tile-title">{tile.title}</span>
            <span>{tile.text}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
