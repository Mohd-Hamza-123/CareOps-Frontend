"use client";

import { useState } from "react";
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login submitted:", form);
  };

  const fields = [
    {
      id: "email",
      label: "Email Address",
      type: "email",
      placeholder: "jane@example.com",
      icon: <FiMail className="w-5 h-5" />,
    },
    {
      id: "password",
      label: "Password",
      type: showPassword ? "text" : "password",
      placeholder: "Enter your password",
      icon: <FiLock className="w-5 h-5" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0e0e10] flex items-center justify-center px-4 font-[family-name:var(--font-geist-sans)]">
      <div className="relative w-full max-w-md">

        {/* Card */}
        <div className="relative rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-xl p-8 shadow-2xl shadow-black/40">

          {/* Top accent line */}
          <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-violet-500/60 to-transparent" />

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-white">Welcome back</h1>
            <p className="mt-1.5 text-sm text-white/40">Sign in to continue to your account.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map(({ id, label, type, placeholder, icon }) => (
              <div key={id}>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor={id} className="text-xs font-medium tracking-wide text-white/50 uppercase">
                    {label}
                  </label>
                  {id === "password" && (
                    <a href="#" className="text-xs text-violet-400 hover:text-violet-300 transition-colors">
                      Forgot password?
                    </a>
                  )}
                </div>

                <div
                  className={`
                  relative flex items-center rounded-xl border transition-all duration-200
                  ${focused === id
                      ? "border-violet-500/60 bg-violet-500/5 shadow-[0_0_0_3px_rgba(139,92,246,0.10)]"
                      : "border-white/[0.08] bg-white/[0.03] hover:border-white/[0.15] hover:bg-white/[0.05]"
                    }
                `}
                >
                  <span className={`pl-3.5 transition-colors duration-200 ${focused === id ? "text-violet-400" : "text-white/25"}`}>
                    {icon}
                  </span>

                  <input
                    id={id}
                    name={id}
                    type={type}
                    placeholder={placeholder}
                    value={form[id as keyof typeof form]}
                    onChange={handleChange}
                    onFocus={() => setFocused(id)}
                    onBlur={() => setFocused(null)}
                    className="w-full bg-transparent py-3 px-3 text-sm text-white placeholder-white/20 outline-none"
                    required
                  />

                  {id === "password" && (
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="pr-3.5 text-white/25 hover:text-white/60 transition-colors"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <FiEyeOff className="w-4 h-4" />
                      ) : (
                        <FiEye className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* CTA */}
            <button
              type="submit"
              className="group relative mt-2 w-full overflow-hidden rounded-xl bg-violet-600 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-violet-500 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:ring-offset-2 focus:ring-offset-[#0e0e10]"
            >
              <span className="flex items-center justify-center gap-2">
                Sign In
                <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/[0.06]" />
            <span className="text-xs text-white/25">or continue with</span>
            <div className="h-px flex-1 bg-white/[0.06]" />
          </div>

          {/* OAuth */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] py-2.5 text-sm text-white/60 transition-all duration-200 hover:border-white/[0.15] hover:bg-white/[0.06] hover:text-white/80 active:scale-[0.98]"
          >
            <FcGoogle className="w-4 h-4" />
            Continue with Google
          </button>

          {/* Footer */}
          <p className="mt-6 text-center text-xs text-white/30">
            Don&apos;t have an account?{" "}
            <a href="/register" className="text-violet-400 hover:text-violet-300 transition-colors">
              Create one free
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}