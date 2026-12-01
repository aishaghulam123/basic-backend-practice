import { Outlet } from "react-router-dom";
import { useAuthContext } from "./context/AuthContext";
import Header from "./components/Header";
import Footer from "./components/Footer";

// jab tak user load ho raha ho Loading dikhao
function App() {
  const { loading } = useAuthContext();

  if (loading) return <p className="container">Loading...</p>;

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default App;
