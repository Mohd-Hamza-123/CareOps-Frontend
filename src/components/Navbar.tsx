"use client";

import Link from "next/link";
import { FiBell } from "react-icons/fi";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { User } from "@/types";
import LogoutButton from "./LogoutButton";


export function DashboardNavbar() {
  
  const queryClient = useQueryClient();
  const user = queryClient.getQueryData(queryKeys.auth.me) as User | undefined;

  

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
       <LogoutButton />
      </div>
    </header>
  );
}