"use client";

import { useState } from "react";
import { FiLock, FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";
import Link from "next/link";

export default function ResetPasswordPage() {
  const [form, setForm] = useState({
    password: "",
    confirmPassword: "",
  });

  const [show, setShow] = useState({
    password: false,
    confirmPassword: false,
  });

  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("New password:", form);
  };

  const fields = [
    {
      id: "password",
      label: "New Password",
      type: show.password ? "text" : "password",
      placeholder: "Enter new password",
    },
    {
      id: "confirmPassword",
      label: "Confirm Password",
      type: show.confirmPassword ? "text" : "password",
      placeholder: "Confirm password",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0b0b0c] flex items-center justify-center px-4">

      <div className="w-full max-w-md">

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Reset password
          </h1>
          <p className="mt-1 text-sm text-white/40">
            Enter your new password below
          </p>
        </div>

        {/* Card */}
        <div className="rounded-xl border border-white/[0.06] bg-[#0b0b0c] p-6">

          <form onSubmit={handleSubmit} className="space-y-4">

            {fields.map(({ id, label, type, placeholder }) => (
              <div key={id}>
                <label className="text-xs text-white/50 mb-1 block">
                  {label}
                </label>

                <div
                  className={`
                    flex items-center rounded-lg border transition-all
                    ${focused === id
                      ? "border-white/20 bg-white/[0.03]"
                      : "border-white/[0.08] hover:border-white/[0.15]"
                    }
                  `}
                >
                  <span className="pl-3 text-white/30">
                    <FiLock className="w-5 h-5" />
                  </span>

                  <input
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

                  <button
                    type="button"
                    onClick={() =>
                      setShow((prev) => ({
                        ...prev,
                        [id]: !prev[id as keyof typeof prev],
                      }))
                    }
                    className="pr-3 text-white/30 hover:text-white/70"
                  >
                    {show[id as keyof typeof show] ? (
                      <FiEyeOff className="w-4 h-4" />
                    ) : (
                      <FiEye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            ))}

            {/* Button */}
            <button
              type="submit"
              className="w-full rounded-lg bg-white text-black py-3 text-sm font-medium hover:bg-white/90 transition"
            >
              <span className="flex items-center justify-center gap-2">
                Reset Password
                <FiArrowRight className="w-4 h-4" />
              </span>
            </button>
          </form>

          {/* Footer */}
          <p className="mt-6 text-center text-xs text-white/40">
            Back to{" "}
            <Link href="/login" className="text-white hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}