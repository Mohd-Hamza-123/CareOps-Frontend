"use client";

import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { FiBell } from "react-icons/fi";
// import { Avatar, AvatarFallback } 
import Link from "next/link";

export function DashboardNavbar() {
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
          {/* <Avatar>
            <AvatarFallback>H</AvatarFallback>
          </Avatar> */}

          <div className="hidden md:block text-sm">
            <p className="font-medium">Hamza</p>
            <p className="text-muted-foreground text-xs">Admin</p>
          </div>
        </div>

        {/* LOGOUT */}
        <Button variant="destructive" size="sm">
          Logout
        </Button>
      </div>
    </header>
  );
}