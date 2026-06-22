import { useState } from "react";
import { AuthContext } from "./AuthContextValue";

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user")) || null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);
  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  );

  const login = (userData, jwtToken) => {
    setUser(userData);
    setToken(jwtToken || "");

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    if (jwtToken) {
      localStorage.setItem("token", jwtToken);
    }
  };

  const logout = () => {
    setUser(null);
    setToken("");

    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  const isAuthenticated = !!user && !!token;

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
