import React from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen text-white flex items-center justify-center px-4">
            <div className="w-full max-w-4xl">

                {/* Card Container */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-2xl shadow-xl p-8">

                    {/* Optional Header */}
                    <div className="mb-6">
                        <h1 className="text-2xl font-semibold">Create Your Workspace</h1>
                        <p className="text-sm text-neutral-400 mt-1">
                            Set up your business details to get started
                        </p>
                    </div>

                    {/* Page Content */}
                    {children}
                </div>
            </div>
        </div>
    );
}