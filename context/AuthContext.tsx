"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { User } from "@/types";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, role?: User["role"]) => void;
  logout: () => void;
}

const DEMO_USER: User = {
  id: "usr_101",
  name: "Harsh Pandey",
  email: "engineer@industrial-ai.com",
  role: "Maintenance Engineer",
  plantLocation: "Plant 4 - Turbomachinery Division",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("genai_pm_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        setUser(DEMO_USER);
      }
    }
    setLoading(false);
  }, []);

  const login = (email: string, role: User["role"] = "Maintenance Engineer") => {
    const nameFromEmail = email.split("@")[0].replace(/[._]/g, " ");
    const formattedName = nameFromEmail
      ? nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1)
      : "Industrial Engineer";

    const newUser: User = {
      id: `usr_${Date.now()}`,
      name: formattedName || "Industrial Engineer",
      email: email,
      role: role,
      plantLocation: "Plant 4 - Turbomachinery Division",
      avatar: DEMO_USER.avatar,
    };

    setUser(newUser);
    localStorage.setItem("genai_pm_user", JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("genai_pm_user");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-cyan-400 font-mono text-sm">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
          Initializing GenAI Maintenance Portal...
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
