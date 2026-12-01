import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import Signup from "../pages/Signup";
import Login from "../pages/Login";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";
import Dashboard from "../layout/DashboardLayout";
import ProtectedRoutes from "../components/ProtectedRoutes";
import Profile from "../pages/dashboard/Profile";
import Wishlist from "../pages/Wishlist";
import Cart from "../pages/Cart";
import ArticleDetail from "../pages/ArticleDetail";
import DashboardArticles from "../pages/dashboard/DashboardArticles";
import ArticleForm from "../pages/dashboard/ArticleForm";
import Overview from "../pages/dashboard/Overview";
import Users from "../pages/dashboard/Users";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "signup", element: <Signup /> },
      { path: "login", element: <Login /> },
      { path: "forgot-password", element: <ForgotPassword /> },
      { path: "reset-password/:token", element: <ResetPassword /> },
      { path: "articles/:id", element: <ArticleDetail /> },
      // login zaroori
      { path: "wishlist", element: <ProtectedRoutes><Wishlist /></ProtectedRoutes> },
      { path: "cart", element: <ProtectedRoutes><Cart /></ProtectedRoutes> },
    ],
  },

  ////////////////////// ADMIN Routes (sirf admin)
  {
    path: "/admin/dashboard",
    element: (
      <ProtectedRoutes role="admin">
        <Dashboard />
      </ProtectedRoutes>
    ),
    children: [
      { index: true, element: <Overview /> },
      { path: "users", element: <Users /> },
      { path: "profile", element: <Profile /> },
      { path: "articles", element: <DashboardArticles /> },
      { path: "articles/new", element: <ArticleForm /> },
      { path: "articles/edit/:id", element: <ArticleForm /> },
    ],
  },

  ////////////////////// User Routes (koi bhi login user)
  {
    path: "/user/dashboard",
    element: (
      <ProtectedRoutes>
        <Dashboard />
      </ProtectedRoutes>
    ),
    children: [
      { index: true, element: <Overview /> },
      { path: "profile", element: <Profile /> },
      { path: "articles", element: <DashboardArticles /> },
      { path: "articles/new", element: <ArticleForm /> },
      { path: "articles/edit/:id", element: <ArticleForm /> },
      { path: "settings", element: <h1>Settings</h1> },
    ],
  },
]);

export default router;
