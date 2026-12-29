
"use client";

import Link from "next/link";
import { api } from "@/lib/api";
import { FiPlus } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import LogoutButton from "@/components/LogoutButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Card, CardContent } from "@/components/ui/card";
import WorkspaceCard from "@/components/Cards/WorkspaceCard";

type Workspace = {
  id: number;
  name: string;
  address: string;
  status: string;
};

export default function Workspaces() {
  const router = useRouter();

  const { data, isLoading } = useQuery({
    queryKey: ["workspaces"],
    queryFn: api.getWorkspace,
    retry: false,
    staleTime: 1000 * 60 * 5,
  });

  const workspaces: Workspace[] = data?.data || [];

  return (
    
    <div className="min-h-screen flex flex-col bg-background">

      {/* NAVBAR */}
      <WorkspaceHeader />

      {/* PAGE CONTENT */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-6">

        <div className="space-y-6">

          {/* HEADER */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-semibold">
                Your Workspaces
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage and switch between your businesses
              </p>
            </div>

            <Button onClick={() => router.push("/workspace/new")}>
              <FiPlus className="mr-2" />
              Create Workspace
            </Button>
          </div>

          {/* CONTENT */}
          {isLoading ? (
            <WorkspacesSkeleton />
          ) : workspaces.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {workspaces.map((ws) => (
                <WorkspaceCard ws={ws} key={ws.id} />
              ))}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

/* ================= EMPTY STATE ================= */

function EmptyState() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
      <h2 className="text-lg font-medium">
        No workspaces yet
      </h2>

      <p className="text-sm text-muted-foreground">
        Create your first workspace to get started
      </p>

      <Button onClick={() => router.push("/workspace/new")}>
        <FiPlus className="mr-2" />
        Create Workspace
      </Button>
    </div>
  );
}

/* ================= SKELETON ================= */

function WorkspacesSkeleton() {
  return (
    <div className="space-y-6">

      {/* HEADER SKELETON */}
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-4 w-64" />
        </div>

        <Skeleton className="h-10 w-40 rounded-md" />
      </div>

      {/* GRID SKELETON */}
      <div className="grid md:grid-cols-2 gap-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="border">
            <CardContent className="p-5 space-y-3">

              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-9 w-36 mt-3 rounded-md" />

            </CardContent>
          </Card>
        ))}
      </div>

    </div>
  );
}


export function WorkspaceHeader() {
  return (
    <header className="h-16 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6 flex items-center justify-between">

      {/* LEFT */}
      <div className="flex items-center gap-6">
        <Link href="/workspaces">
          <h1 className="text-xl font-bold tracking-tight hover:opacity-80 transition">
            CareOps
          </h1>
        </Link>

        <span className="text-sm text-muted-foreground hidden sm:block">
          Workspaces
        </span>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <LogoutButton />
      </div>

    </header>
  );
}