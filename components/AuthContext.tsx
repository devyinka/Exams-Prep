import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import React, { createContext, useContext, useEffect, useState } from "react";
import { Platform } from "react-native";
import api from "../constants/api";

// expo-secure-store is not available on web — fall back to localStorage
const storage = {
  async getItem(key: string): Promise<string | null> {
    if (Platform.OS === "web") {
      return localStorage.getItem(key);
    }
    return SecureStore.getItemAsync(key);
  },
  async setItem(key: string, value: string): Promise<void> {
    if (Platform.OS === "web") {
      localStorage.setItem(key, value);
      return;
    }
    return SecureStore.setItemAsync(key, value);
  },
  async removeItem(key: string): Promise<void> {
    if (Platform.OS === "web") {
      localStorage.removeItem(key);
      return;
    }
    return SecureStore.deleteItemAsync(key);
  },
};

import { AuthContextType, User } from "../types/type";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  //  const [forgot, setForgot] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  useEffect(() => {
    // Check if user is logged in on app start
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      // Check if user has completed onboarding
      const onboardingStatus = await storage.getItem("onboardingCompleted");
      setHasCompletedOnboarding(onboardingStatus === "true");

      // Check if user is logged in
      const token = await getStoredToken();
      if (token) {
        const userData = await verifyTokenWithBackend(token);
        setUser(userData);
      }
    } catch (error) {
      console.error("Auth check failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    if (!email || !password) {
      setError("Email and password are required");
      setIsLoading(false);
      return;
    }
    try {
      // Call your backend login API using axios
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const { token, user: userData } = response.data;

      // Store token securely
      await storeToken(token);
      setUser(userData);

      // Navigate to main app
      router.replace("/(tabs)");
    } catch (error) {
      setError("Invalid email or password");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  const signup = async (email: string, password: string, name: string) => {
    if (isLoading) return; // Prevent multiple signup attempts
    if (
      !email ||
      !password ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !name.trim() ||
      password.length < 6
    ) {
      setError(
        "Please ensure you follow the correct format and all fields are filled",
      );
      return;
    }
    setIsLoading(true);
    try {
      // Call your backend signup API using axios
      const response = await api.post("/auth/register", {
        email,
        password,
        name,
      });

      const { token, user: userData } = response.data;

      // Store token securely
      await storeToken(token);
      setUser(userData);

      // Navigate to main app
      router.replace("/(tabs)");
    } catch (error: any) {
      setError(error.response?.data?.message || "Signup failed");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      // Clear stored token
      await removeToken();
      setUser(null);
      // Navigate to login
      router.replace("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const Forgotpassword = async (email: string) => {
    setIsLoading(true);
    try {
      await api.post("/auth/forgot-password", { email });
    } catch (error: any) {
      setError(error.response?.data?.message || error.message);
    }
    setIsLoading(false);
  };

  const completeOnboarding = async () => {
    try {
      await storage.setItem("onboardingCompleted", "true");
      setHasCompletedOnboarding(true);
    } catch (error) {
      console.error("Error saving onboarding status:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        error,
        logout,
        setError,
        isLoading,
        Forgotpassword,
        hasCompletedOnboarding,
        completeOnboarding,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

// Helper functions for token storage (implement based on your needs)
async function getStoredToken(): Promise<string | null> {
  try {
    return await storage.getItem("authToken");
  } catch (error) {
    console.error("Error getting token:", error);
    return null;
  }
}

async function storeToken(token: string): Promise<void> {
  try {
    await storage.setItem("authToken", token);
  } catch (error) {
    console.error("Error storing token:", error);
  }
}

async function removeToken(): Promise<void> {
  try {
    await storage.removeItem("authToken");
  } catch (error) {
    console.error("Error removing token:", error);
  }
}

async function verifyTokenWithBackend(token: string): Promise<User> {
  const response = await api.get("/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.user;
}
