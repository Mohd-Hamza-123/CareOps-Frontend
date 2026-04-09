import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type User = {
  id: string;
  name: string;
  email: string;
};

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Load user on app start
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await api.getMe();
        if (data?.user) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // 🔹 Login
  const login = async (email: string, password: string) => {
    const data = await api.login({ email, password });

    if (data?.user) {
      setUser(data.user);
    }

    return data;
  };

  // 🔹 Register
  const register = async (name: string, email: string, password: string) => {
    const data = await api.register({ name, email, password });

    if (data?.user) {
      setUser(data.user);
    }

    return data;
  };

  // 🔹 Logout
  const logout = async () => {
    await api.logout();
    setUser(null);
  };

  return {
    user,
    loading,
    login,
    register,
    logout,
  };
}