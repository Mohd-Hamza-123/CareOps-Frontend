"use client";

import { toast } from "sonner";
import { api } from "@/lib/api";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner"
import { useMutation } from "@tanstack/react-query";
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";

export default function LoginPage() {

    const router = useRouter()
    const [form, setForm] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [focused, setFocused] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const mutation = useMutation({
        mutationFn: api.login,
        onSuccess: (data) => {
            router.push("/");
            // console.log(data)
            toast.success(data?.message || "Login successful");
        },
        onError: (err) => {
            console.log(err)
            toast.error(err.message);
        }
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        mutation.mutate({ ...form })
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
                        className={`flex items-center rounded-lg border transition-all
                  ${focused === id ? "border-white/20 bg-white/3" : "border-white/8 bg-transparent hover:border-white/15"}`}>
                        <span className="pl-3 text-white/30"> {icon}</span>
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
            <Button
                disabled={mutation.isPending}
                type="submit"
                className="w-full rounded-lg bg-white text-black py-5 text-sm font-medium hover:bg-white/90 transition">
                <span className="flex items-center justify-center gap-2">
                    {mutation.isPending ? <Spinner /> : <>
                        login <FiArrowRight className="w-4 h-4" />
                    </>}
                </span>
            </Button>
        </form>


    );
}