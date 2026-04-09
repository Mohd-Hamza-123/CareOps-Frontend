"use client";

import { useState } from "react";
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", form);
  };

  const fields = [
    {
      id: "name",
      label: "Full Name",
      type: "text",
      placeholder: "Jane Doe",
      icon: <FiUser className="w-5 h-5" />,
    },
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
      placeholder: "Min. 8 characters",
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
          <div className="mb-4">
            <h1 className="text-2xl font-semibold tracking-tight text-white">Create an account</h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map(({ id, label, type, placeholder, icon }) => (
              <div key={id}>
                <label
                  htmlFor={id}
                  className="mb-1.5 block text-xs font-medium tracking-wide text-white/50 uppercase"
                >
                  {label}
                </label>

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
                        <FiEyeOff className="w-4.5 h-4.5" />
                      ) : (
                        <FiEye className="w-4.5 h-4.5" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* Password strength hint */}
            {form.password.length > 0 && (
              <div className="flex gap-1 pt-0.5">
                {[1, 2, 3, 4].map((i) => {
                  const strength = Math.min(Math.floor(form.password.length / 3), 4);
                  const colors = ["bg-red-500", "bg-orange-400", "bg-yellow-400", "bg-emerald-400"];
                  return (
                    <div
                      key={i}
                      className={`h-0.5 flex-1 rounded-full transition-all duration-300 ${
                        i <= strength ? colors[strength - 1] : "bg-white/10"
                      }`}
                    />
                  );
                })}
              </div>
            )}

            {/* CTA */}
            <button
              type="submit"
              className="group relative mt-2 w-full overflow-hidden rounded-xl bg-violet-600 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-violet-500 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:ring-offset-2 focus:ring-offset-[#0e0e10]"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Create Account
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
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] py-2.5 text-sm text-white/60 transition-all duration-200 hover:border-white/[0.15] hover:bg-white/[0.06] hover:text-white/80 active:scale-[0.98]"
            >
              <FcGoogle className="w-4 h-4" />
              Google
            </button>
          </div>

          {/* Footer */}
          <p className="mt-6 text-center text-xs text-white/30">
            Already have an account?{" "}
            <a href="#" className="text-violet-400 hover:text-violet-300 transition-colors">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}