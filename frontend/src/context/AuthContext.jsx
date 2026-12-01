import { createContext, useContext, useEffect, useState } from "react";
import { getToken, setUser as saveUser, removeToken, removeUser } from "../utils/auth";
import { fetchUserFromServer } from "../services/auth";

const AuthContext = createContext();

// provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // app khulte hi token se user load karna (refresh par bhi login rahe)
  const loadUser = async () => {
    const token = getToken();
    if (!token) {
      return setLoading(false);
    }
    try {
      const user = await fetchUserFromServer();
      setUser(user);
      saveUser(user); // localStorage mein bhi taza data
    } catch (error) {
      // token expire / galat ho to logout kar do
      console.log("error in fetching user ", error.message);
      removeToken();
      removeUser();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

/// consume
export const useAuthContext = () => useContext(AuthContext);
