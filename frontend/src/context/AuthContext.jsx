import { createContext, useContext, useEffect, useState } from "react";

import { getCurrentUser } from "../api/auth.js";

const AuthContext = createContext(undefined);

function getStorageWithToken() {
  if (localStorage.getItem("accessToken")) return localStorage;
  if (sessionStorage.getItem("accessToken")) return sessionStorage;
  return null;
}

function getStoredUser() {
  const storage = getStorageWithToken();
  const rawUser = storage?.getItem("currentUser");

  if (!rawUser) return null;

  try {
    return JSON.parse(rawUser);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);
  const [isLoadingUser, setIsLoadingUser] = useState(true);

  useEffect(() => {
    const storage = getStorageWithToken();
    const token = storage?.getItem("accessToken");

    if (!storage || !token) {
      setIsLoadingUser(false);
      return;
    }

    getCurrentUser(token)
      .then((currentUser) => {
        setUser(currentUser);
        storage.setItem("currentUser", JSON.stringify(currentUser));
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => setIsLoadingUser(false));
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoadingUser, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }

  return context;
}
