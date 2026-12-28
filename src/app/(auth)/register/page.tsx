
"use client";

import Link from "next/link";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  signupSchema,
  type SignupInput,
} from "@/lib/schemas/auth.schema";

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { ApiError } from "@/lib/api-error";
import { getApiErrorMessage } from "@/lib/api-utils";

export default function RegisterPage() {

  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const mutation = useMutation({
    mutationFn: api.register,
    onSuccess: () => {
      toast.success("Account created successfully");
      router.push("/login");
    },
    onError: (error: unknown) => {
      toast.error(
        error instanceof ApiError
          ? getApiErrorMessage(error)
          : "An unexpected error occurred. Please try again later."
      );
    },
  });

  const onSubmit = (data: SignupInput) => {
    mutation.mutate(data);
  };

  const guestMutation = useMutation({
    mutationFn: api.guest,
    onSuccess: () => {
      toast.success("Guest session created successfully");
      router.push("/guest-dashboard");
    },
    onError: (error: unknown) => {
      toast.error(
        error instanceof ApiError
          ? getApiErrorMessage(error)
          : "An unexpected error occurred. Please try again later."
      );
    }
  });

  const fields = [
    {
      id: "name",
      label: "Full Name",
      placeholder: "Jane Doe",
      icon: User,
    },
    {
      id: "email",
      label: "Email Address",
      placeholder: "jane@example.com",
      icon: Mail,
    },
    {
      id: "password",
      label: "Password",
      placeholder: "Minimum 8 characters",
      icon: Lock,
    },
  ] as const;

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-2"
      >
        {fields.map(({ id, label, placeholder, icon: Icon }) => {
          const field = register(id);

          return (
            <div key={id} className="space-y-1.5">

              <Label
                htmlFor={id}
                className="text-[13px] font-medium text-zinc-300"
              >
                {label}
              </Label>

              <div
                className={`
                  flex h-10 items-center rounded-xl border
                  bg-[#18181b] transition-all duration-200
                  ${errors[id]
                    ? "border-red-500/70"
                    : focused === id
                      ? "border-white/30 ring-2 ring-white/[0.06]"
                      : "border-white/[0.08] hover:border-white/[0.16]"
                  }
                `}
              >
                <Icon className="ml-3.5 h-[17px] w-[17px] shrink-0 text-zinc-500" />

                <Input
                  {...field}
                  id={id}
                  type={
                    id === "password"
                      ? showPassword
                        ? "text"
                        : "password"
                      : id === "email"
                        ? "email"
                        : "text"
                  }
                  placeholder={placeholder}
                  aria-invalid={!!errors[id]}
                  onFocus={() => setFocused(id)}
                  onBlur={(e) => {
                    field.onBlur(e);
                    setFocused(null);
                  }}
                  className="
  h-full w-full min-w-0
  !border-0 !bg-transparent
  px-3 text-sm text-white
  !shadow-none
  placeholder:text-zinc-600
  focus-visible:!border-0
  focus-visible:!ring-0
  focus-visible:!ring-offset-0
  aria-[invalid=true]:!border-0
  aria-[invalid=true]:!ring-0
"
                />

                {id === "password" && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowPassword(!showPassword)}
                    className="mr-1 h-7 w-7 shrink-0 text-zinc-500 hover:bg-white/[0.05] hover:text-white cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                )}
              </div>

              {/* Validation Error */}
              {errors[id] && (
                <p className="text-xs text-red-400">
                  {errors[id].message}
                </p>
              )}

            </div>
          );
        })}

        {/* Create Account */}
        <Button
          type="submit"
          disabled={mutation.isPending || isSubmitting}
          className="
            mt-1 h-10 w-full rounded-xl
            bg-white text-sm font-semibold text-black
            hover:bg-zinc-200
            transition-all duration-200
            disabled:opacity-50
          "
        >
          {mutation.isPending ? (
            <>
              <Spinner />
              Creating Account...
            </>
          ) : (
            <>
              Create Account
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </form>

      {/* Divider */}
      <div className="my-4 flex items-center gap-4">
        <div className="h-px flex-1 bg-white/[0.08]" />

        <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-600">
          Or
        </span>

        <div className="h-px flex-1 bg-white/[0.08]" />
      </div>

      {/* Guest Login */}
      <Button
        type="button"
        variant="outline"
        onClick={() => guestMutation.mutate()}
        disabled={guestMutation.isPending}
        className="
          h-10 w-full rounded-xl
          border-white/[0.1] bg-transparent
          text-sm font-medium text-zinc-300
          hover:border-white/20
          hover:bg-white/[0.04] hover:text-white
          transition-all duration-200
        "
      >
        <UserRound className="mr-2 h-4 w-4" />
        Login as Guest
      </Button>

      {/* Footer */}
      <p className="mt-4 text-center text-sm text-zinc-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-white underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </>
  );
}
