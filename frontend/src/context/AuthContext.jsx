import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import {
  loginUser,
  registerUser,
  getProfile,
} from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore authentication after page refresh
  useEffect(() => {

    const initializeAuth = async () => {
      const token = sessionStorage.getItem("token");

      try {
        if (token) {
          const data = await getProfile();

          setUser(data.user);
        }
      } catch (error) {
        sessionStorage.removeItem("token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();

  }, []);

  // Login
  const login = async (credentials) => {

    const data = await loginUser(credentials);

    sessionStorage.setItem("token", data.token);

    setUser(data.user);

    return data;
  };

  // Registration
  const register = async (userData) => {

    const data = await registerUser(userData);

    return data;
  };

  // Logout
  const logout = () => {

    sessionStorage.removeItem("token");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom authentication hook
export const useAuth = () => {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
};