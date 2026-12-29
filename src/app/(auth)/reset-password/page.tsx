"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";

import {
  resetPasswordSchema,
  type ResetPasswordInput,
} from "@/lib/schemas/auth.schema";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { ApiError } from "@/lib/api-error";
import { getApiErrorMessage } from "@/lib/api-utils";

export default function ResetPasswordPage() {


  const router = useRouter();

  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const isTokenMissing = !token;

  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onTouched",
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const mutation = useMutation({
    mutationFn: api.resetPassword,
    onSuccess: (data) => {
      toast.success(data.success ? "Password reset successfully" : "Password reset failed");
      router.push("/login");
    },
    onError: (error) => {
      toast.error(
        error instanceof ApiError
          ? getApiErrorMessage(error)
          : "An unexpected error occurred. Please try again later."
      );
    },
  });

  const onSubmit = async (data: ResetPasswordInput) => {
    if (isTokenMissing) {
      toast.error("Token is missing. Please check your email for the reset link.");
      return;
    }
    mutation.mutate({ password: data.password, token: token as string });
  };

  const fields = [
    {
      id: "password",
      label: "New Password",
      placeholder: "Enter new password",
      showPassword,
      togglePassword: () => setShowPassword(!showPassword),
    },
    {
      id: "confirmPassword",
      label: "Confirm Password",
      placeholder: "Confirm new password",
      showPassword: showConfirmPassword,
      togglePassword: () =>
        setShowConfirmPassword(!showConfirmPassword),
    },
  ] as const;

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-3"
      >
        {fields.map(
          ({
            id,
            label,
            placeholder,
            showPassword,
            togglePassword,
          }) => {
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
                  <Lock className="ml-3.5 h-[17px] w-[17px] shrink-0 text-zinc-500" />

                  <Input
                    {...field}
                    id={id}
                    type={showPassword ? "text" : "password"}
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

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={togglePassword}
                    className="mr-1 h-7 w-7 shrink-0 text-zinc-500 hover:bg-white/[0.05] hover:text-white cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                {errors[id] && (
                  <p className="text-xs text-red-400">
                    {errors[id].message}
                  </p>
                )}

              </div>
            );
          }
        )}

        {/* Password Requirements */}
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
          <p className="mb-2 text-xs font-medium text-zinc-400">
            Password requirements
          </p>

          <ul className="space-y-1.5 text-xs text-zinc-500">
            <li>• Minimum 8 characters</li>
            <li>• At least one uppercase letter</li>
            <li>• At least one lowercase letter</li>
            <li>• At least one number</li>
          </ul>
        </div>

        {/* Reset Password Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="
            mt-1 h-10 w-full rounded-xl
            bg-white text-sm font-semibold text-black
            hover:bg-zinc-200
            transition-all duration-200
            disabled:opacity-50
          "
        >
          {isSubmitting ? (
            <>
              <Spinner />
              Resetting Password...
            </>
          ) : (
            <>
              Reset Password
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </form>

      {/* Footer */}
      <p className="mt-5 text-center text-sm text-zinc-500">
        Remember your password?{" "}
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