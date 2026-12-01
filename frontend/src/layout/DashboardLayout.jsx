import { Outlet } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";

// sidebar fix, baaki page <Outlet /> mein badalta hai
function Dashboard() {
  return (
    <div className="dash">
      <Sidebar />
      <main className="dash-main">
        <Outlet />
      </main>
    </div>
  );
}

export default Dashboard;
