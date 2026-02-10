import { createContext, useState } from "react";
import api from "../api/axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // login returns the user object on success, null on failure
  const login = async (email, password) => {
    try {
      const res = await api.post(
        "/auth/login",
        { email, password },
        { withCredentials: true }
      );
      setUser(res.data.user);
      return res.data.user;
    } catch (err) {
      console.error("Login failed:", err);
      setUser(null); // clear previous user so auto-login doesn't happen
      return null;
    }
  };

  const logout = async () => {
    try {
      // optional logout endpoint if you add it to backend
      await api.post("/auth/logout", {}, { withCredentials: true }).catch(()=>{});
    } catch (err) {
      console.error("Logout error:", err);
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
