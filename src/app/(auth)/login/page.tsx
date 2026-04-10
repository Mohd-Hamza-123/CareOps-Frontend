"use client";

import { useState } from "react";
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { useAuth } from "@/hooks/useAuth";

export default function LoginPage() {
    const { login } = useAuth();
    const [form, setForm] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [focused, setFocused] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        login(form.email, form.password);
    };

    const fields = [
        {
            id: "email",
            label: "Email",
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
                <div className="rounded-xl border border-white/[0.06] bg-[#0b0b0c] p-6">

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {fields.map(({ id, label, type, placeholder, icon }) => (
                            <div key={id}>
                                <div className="flex items-center justify-between mb-1">
                                    <label className="text-xs text-white/50">
                                        {label}
                                    </label>

                                    {id === "password" && (
                                        <a href="#" className="text-xs text-white/40 hover:text-white">
                                            Forgot?
                                        </a>
                                    )}
                                </div>

                                <div
                                    className={`
                  flex items-center rounded-lg border transition-all
                  ${focused === id
                                            ? "border-white/20 bg-white/[0.03]"
                                            : "border-white/[0.08] bg-transparent hover:border-white/[0.15]"
                                        }
                `}
                                >
                                    <span className="pl-3 text-white/30">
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
                                            className="pr-3 text-white/30 hover:text-white/70"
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
                            className="w-full rounded-lg bg-white text-black py-3 text-sm font-medium hover:bg-white/90 transition"
                        >
                            <span className="flex items-center justify-center gap-2">
                                Sign In
                                <FiArrowRight className="w-4 h-4" />
                            </span>
                        </button>
                    </form>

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
                        <a href="/register" className="text-white hover:underline">
                            Create one
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}