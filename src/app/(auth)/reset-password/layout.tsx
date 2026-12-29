import { ReactNode } from "react";

export default function ResetPasswordLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className="min-h-dvh bg-[#09090b] flex items-center justify-center px-4 py-3">
      <div className="w-full max-w-[420px]">

        {/* Header */}
        <div className="mb-5 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Reset Password
          </h1>

          <p className="mt-1.5 text-sm text-zinc-500">
            Create a new password for your account
          </p>
        </div>

        {/* Reset Password Card */}
        <div className="rounded-2xl border border-white/[0.09] bg-[#111113] p-5 sm:p-6 shadow-2xl shadow-black/30">
          {children}
        </div>

      </div>
    </main>
  );
}