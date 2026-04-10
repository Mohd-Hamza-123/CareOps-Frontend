import { toast } from "sonner";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type User = {
  id: string;
  name: string;
  email: string;
};

export function useAuth() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await api.getMe();

        if (data?.user) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (err: any) {
        setUser(null);
        toast.error(err?.message || "Failed to fetch user");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const data = await api.login({ email, password });
      console.log(data)
      if (data?.success) {
        toast.success(data?.message);
        router.push("/");
      }
      toast.error("Invalid response");
    } catch (err: any) {
      toast.error(err?.message || "Login failed");
    }
  };

  const register = async (
    name: string,
    email: string,
    password: string
  )=> {
    try {
      const data = await api.register({ name, email, password });
      // console.log(data)
      if (data?.success) {
        toast.success(data?.message);
        login(email, password);
      }
      toast.error("Invalid response");
    } catch (err: any) {
      toast.error(err?.message || "Registration failed");
    }
  };

  const logout = async () => {
    try {
      await api.logout();
      setUser(null);
      toast.success("Logged out");
    } catch (err: any) {
      toast.error(err?.message || "Logout failed");
    }
  };

  return {
    user,
    loading,
    login,
    register,
    logout,
  };
}