import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

// Centralized API base URL
const apiUrl = import.meta.env.VITE_REACT_APP_DATABASE_PORT;
const API_BASE = `http://localhost:${apiUrl}`;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  // Helper: Normalize all path's
  const normalizeUser = (userData) => {
    if (!userData) return null;

    const normalized = { ...userData };

    for (const [key, value] of Object.entries(normalized)) {
      if (
        typeof value === "string" &&
        (value.startsWith("uploads/") || value.startsWith("/uploads/")) &&
        !value.startsWith("http")
      ) {
        normalized[key] = `${API_BASE}/${value.replace(/^\/+/, "")}`;
      }
    }

    return normalized;
  };


  // 🔹 Fetch current user profile
  const fetchUserProfile = async (jwt = token) => {
    if (!jwt) return;
    try {
      const res = await fetch(`${API_BASE}/users/me`, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      if (!res.ok) throw new Error("Failed to fetch user");
      const data = await res.json();
      setUser(normalizeUser(data));
    } catch (err) {
      console.error("AuthContext: Failed to fetch user profile", err);
      logout();
    }
  };

  // 🔹 Login
  const login = async (jwt) => {
    localStorage.setItem("token", jwt);
    setToken(jwt);
    await fetchUserProfile(jwt);
  };

  // 🔹 Logout
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  // 🔹 Helper: Make authenticated requests globally
  const fetchWithAuth = async (endpoint, options = {}) => {
    const jwt = token || localStorage.getItem("token");
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        ...(options.headers || {}),
        Authorization: `Bearer ${jwt}`,
        "Content-Type": options.headers?.["Content-Type"] || "application/json",
      },
    });
    return res;
  };

  // Auto-load user when app mounts
  useEffect(() => {
    if (token) fetchUserProfile(token);
  }, [token]);

  return (
    <AuthContext.Provider value={{ user, token, API_BASE, login, logout, fetchWithAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
