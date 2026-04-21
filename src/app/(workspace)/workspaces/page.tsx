"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FiPlus } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

type Workspace = {
  id: number;
  name: string;
  address: string;
  status: string;
};

export default function Workspaces() {

  const router = useRouter();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['workspaces'],
    queryFn: api.getWorkspace,
    retry: false, // don't spam if unauthorized
    staleTime: 1000 * 60 * 5, // 5 min cache
  });

  const workspaces = data?.data || []
  console.log(workspaces)

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-5xl mx-auto space-y-6">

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

          <Button onClick={() => router.push("/workspace/new")} className="cursor-pointer">
            <FiPlus className="mr-2" />
            New Workspace
          </Button>
        </div>

        {/* CONTENT */}
        {isLoading ? (
          <WorkspacesSkeleton />
        ) : workspaces.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {workspaces?.map((ws: any) => (
              <WorkspaceCard ws={ws} />
            ))}
          </div>
        )}
      </div>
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

      <Button onClick={() => router.push("/onboarding/create-workspace")}>
        <FiPlus className="mr-2" />
        Create Workspace
      </Button>
    </div>
  );
}

/* ================= Skeleton ================= */

import { Skeleton } from "@/components/ui/skeleton"
import WorkspaceCard from "@/components/Cards/WorkspaceCard";

function WorkspacesSkeleton() {
  return (
    <div className="min-h-screen bg-muted/40 p-6">
      <div className="max-w-5xl mx-auto space-y-6">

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

                {/* Title */}
                <Skeleton className="h-5 w-48" />

                {/* Address */}
                <Skeleton className="h-4 w-36" />

                {/* Status */}
                <Skeleton className="h-4 w-24" />

                {/* Button */}
                <Skeleton className="h-9 w-36 mt-3 rounded-md" />

              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </div>
  )
}