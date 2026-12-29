import Link from "next/link";
import { ReactNode } from "react";

export default function ForgotPasswordLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0b0b0c] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Forgot password
          </h1>
          <p className="mt-1 text-sm text-white/40">
            Enter your email to receive a reset link
          </p>
        </div>

        {/* Card */}
        <div className="rounded-xl border border-white/[0.06] bg-[#0b0b0c] p-6">
          {children}

          {/* Footer */}
          <p className="mt-6 text-center text-xs text-white/40">
            Remember your password?{" "}
            <Link href="/login" className="text-white hover:underline">
              Back to login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}