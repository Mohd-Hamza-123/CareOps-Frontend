"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMe } from "@/hooks/auth/useMe";

interface AuthProviderProps {
    children: React.ReactNode;
    skeleton: React.ReactNode;
    redirectTo: string;
}

export default function AuthProvider({
    children,
    skeleton,
    redirectTo,
}: AuthProviderProps): React.JSX.Element {

    const router = useRouter();
    const { data, isLoading, isError, error } = useMe();

    const isAuthenticated : boolean = data?.user && !isLoading && !isError && data?.success;

    useEffect(() => {
        if (isAuthenticated) {
            router.replace(redirectTo);
        }
    }, [data, router]);

    if (isLoading || !isAuthenticated) {
        return <>{skeleton}</>;
    }

    if (isError && (error as any)?.response?.status !== 401) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                Unable to verify your session. Please try again.
            </div>
        );
    }

    return <>{children}</>;
}