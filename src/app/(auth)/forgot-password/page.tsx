"use client";

import { useState } from "react";
import { FiMail, FiArrowRight } from "react-icons/fi";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Reset link sent to:", email);
  };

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

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email */}
            <div>
              <label className="text-xs text-white/50 mb-1 block">
                Email
              </label>

              <div
                className={`
                  flex items-center rounded-lg border transition-all
                  ${focused
                    ? "border-white/20 bg-white/[0.03]"
                    : "border-white/[0.08] hover:border-white/[0.15]"
                  }
                `}
              >
                <span className="pl-3 text-white/30">
                  <FiMail className="w-5 h-5" />
                </span>

                <input
                  type="email"
                  placeholder="jane@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  className="w-full bg-transparent py-3 px-3 text-sm text-white placeholder-white/20 outline-none"
                  required
                />
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full rounded-lg bg-white text-black py-3 text-sm font-medium hover:bg-white/90 transition"
            >
              <span className="flex items-center justify-center gap-2">
                Send Reset Link
                <FiArrowRight className="w-4 h-4" />
              </span>
            </button>
          </form>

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