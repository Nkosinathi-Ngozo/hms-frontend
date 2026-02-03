import React, { createContext, useContext, useState, useEffect } from "react";
import type { IUser } from "@/contexts/Entities";

const BASE_URL = import.meta.env.VITE_API_URL;

interface AuthContextType {
  user: IUser | null;
  setUser: React.Dispatch<React.SetStateAction<IUser | null>>;
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; must_reset_password?: boolean; message?: string }>;
  adminLogin: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; must_reset_password?: boolean; message?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<IUser | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; must_reset_password?: boolean; message?: string }> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (!response.ok) {
        return { success: false, message: result.detail || "Invalid credentials" };
      }

      setUser(result.user as IUser);
      localStorage.setItem("user", JSON.stringify(result.user));
      localStorage.setItem("token", result.token);

      return { success: true, must_reset_password: result.must_reset_password || false };
    } catch (error: any) {
      console.error(error);
      return { success: false, message: error.message || "Login failed" };
    }
  };

  const adminLogin = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
  
      const result = await response.json();
  
      if (!response.ok) {
        return {
          success: false,
          message: result.detail || "Admin login failed",
        };
      }
  
      // Force admin role on frontend as well (defensive)
      const adminUser: IUser = {
        ...result.user,
        role: "admin",
      };
  
      setUser(adminUser);
      localStorage.setItem("user", JSON.stringify(adminUser));
      localStorage.setItem("token", result.token);
  
      return { success: true };
    } catch (error: any) {
      console.error("Admin login error:", error);
      return {
        success: false,
        message: error.message || "Admin login failed",
      };
    }
  };
  

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        login,
        adminLogin,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
