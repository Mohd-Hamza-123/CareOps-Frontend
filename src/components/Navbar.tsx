"use client";

import Link from "next/link";
import { FiBell } from "react-icons/fi";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { queryKeys } from "@/lib/query-keys";
import { User } from "@/types";

export function DashboardNavbar() {
  
  const router = useRouter();
  const queryClient = useQueryClient();
  const user = queryClient.getQueryData(queryKeys.auth.me) as User | undefined;

  const logoutMutation = useMutation({
    mutationFn: api.logout,
    onSuccess: (data) => {
      router.push("/")
      console.log(data)
      queryClient.clear() // queryClient.clear() wipes everything in React Query
    },
    onError: (error) => {
      console.error(error)
      toast.error(error?.message || "Something went wrong")
    }
  })

  const handleLogout = () => {
    logoutMutation.mutate()
  }

  return (
    <header className="w-full border-b bg-background px-6 py-3 flex items-center justify-between">
      {/* LEFT: LOGO / TITLE */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <h1 className="text-lg font-semibold cursor-pointer">
            CareOps
          </h1>
        </Link>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4">
        {/* NOTIFICATIONS */}
        <Button variant="outline" size="icon">
          <FiBell className="text-lg" />
        </Button>

        {/* THEME TOGGLE */}
        <ThemeToggle />

        {/* USER */}
        <div className="flex items-center gap-2">
          <div className="hidden md:block text-sm">
            <p className="font-medium">{user?.name}</p>
          </div>
        </div>

        {/* LOGOUT */}
        <Button variant="destructive" size="sm" onClick={handleLogout} className="cursor-pointer" disabled={logoutMutation.isPending}>
          Logout
        </Button>
      </div>
    </header>
  );
}