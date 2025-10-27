import React, { createContext, useState, useContext, useEffect } from "react";
import {
  login as loginAPI,
  register as registerAPI,
  getMe,
} from "../utils/api";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const tokenFromStorage = localStorage.getItem("token");
      if (tokenFromStorage) {
        try {
          const data = await getMe();
          setUser(data.data);
        } catch (error) {
          console.error("Failed to fetch user:", error);
          if (
            error.status === 401 ||
            error.message.includes("authorized") ||
            error.message.includes("Not authorized")
          ) {
            setUser(null);
            localStorage.removeItem("token");
          } else {
            console.warn("Network error, keeping token:", error.message);
            setUser(null);
          }
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const data = await loginAPI(email, password);
      if (data.token) {
        localStorage.setItem("token", data.token);
        setUser(data.data);
      }
      return data;
    } catch (error) {
      throw error;
    }
  };

  const register = async (name, email, password) => {
    try {
      const data = await registerAPI(name, email, password);
      if (data.token) {
        localStorage.setItem("token", data.token);
        setUser(data.data);
      }
      return data;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  const value = {
    user,
    token: localStorage.getItem("token"),
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
