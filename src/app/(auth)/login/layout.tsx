import Link from 'next/link';
import React from 'react'
import { FcGoogle } from "react-icons/fc";

export default function layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-[#0b0b0c] flex items-center justify-center px-4">

            <div className="w-full max-w-md">

                {/* Header */}
                <div className="mb-8 text-center">
                    <h1 className="text-2xl font-semibold tracking-tight text-white">
                        Welcome back
                    </h1>
                    <p className="mt-1 text-sm text-white/40">
                        Sign in to your CareOps account
                    </p>
                </div>

                {/* Card */}
                <div className="rounded-xl border border-white/6 bg-[#0b0b0c] p-6">

                    {children}
                    {/* Divider */}
                    <div className="my-6 flex items-center gap-3">
                        <div className="h-px flex-1 bg-white/[0.06]" />
                        <span className="text-xs text-white/30">
                            or continue with
                        </span>
                        <div className="h-px flex-1 bg-white/[0.06]" />
                    </div>

                    {/* Google */}
                    <button
                        type="button"
                        className="w-full flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] py-2.5 text-sm text-white/70 hover:bg-white/[0.04]"
                    >
                        <FcGoogle className="w-4 h-4" />
                        Continue with Google
                    </button>

                    {/* Footer */}
                    <p className="mt-6 text-center text-xs text-white/40">
                        Don&apos;t have an account?{" "}
                        <Link href="/register" className="text-white hover:underline">
                            sign up
                        </Link>
                    </p>
                </div>
            </div>
        </div>


    )
}
