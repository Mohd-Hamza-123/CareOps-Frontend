"use client"
import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { redirect } from 'next/navigation';

export default function AuthProvider({ children }: { children: React.ReactNode }) {

    const { data, isLoading, isError } = useQuery({
        queryKey: ['me'],
        queryFn: api.getMe,
        retry: false, // don't spam if unauthorized
        staleTime: 1000 * 60 * 5, // 5 min cache
    });

    // Optional: debugging
    console.log("User:", data?.user);
    if(data?.user){
        return redirect("/dashboard")
    }
    return <>{children}</>;
}