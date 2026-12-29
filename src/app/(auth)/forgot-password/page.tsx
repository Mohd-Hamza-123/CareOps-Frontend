"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  forgotPasswordSchema,
  type ForgotPasswordInput,
} from "@/lib/schemas/auth.schema";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { ApiError } from "@/lib/api-error";
import { getApiErrorMessage } from "@/lib/api-utils";

export default function ForgotPasswordPage() {
  const [focused, setFocused] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
    },
  });

  const field = register("email");

  const mutation = useMutation({
    mutationFn: api.forgotPassword,
    onSuccess: () => {
      toast.success("Reset link sent to your email");
    },
    onError: (error) => {
      toast.error(
        error instanceof ApiError
          ? getApiErrorMessage(error)
          : "An unexpected error occurred. Please try again later."
      );
    }
  })

  const onSubmit = (data: ForgotPasswordInput) => {
    mutation.mutate(data)
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-3"
    >
      <div className="space-y-1.5">
        <Label
          htmlFor="email"
          className="text-[13px] font-medium text-zinc-300"
        >
          Email Address
        </Label>

        <div
          className={`
            flex h-10 items-center rounded-xl border
            bg-[#18181b] transition-all duration-200
            ${errors.email
              ? "border-red-500/70"
              : focused
                ? "border-white/30 ring-2 ring-white/[0.06]"
                : "border-white/[0.08] hover:border-white/[0.16]"
            }
          `}
        >
          <Mail className="ml-3.5 h-[17px] w-[17px] shrink-0 text-zinc-500" />

          <Input
            {...field}
            id="email"
            type="email"
            placeholder="jane@example.com"
            aria-invalid={!!errors.email}
            onFocus={() => setFocused(true)}
            onBlur={(e) => {
              field.onBlur(e);
              setFocused(false);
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
        </div>

        {errors.email && (
          <p className="text-xs text-red-400">
            {errors.email.message}
          </p>
        )}
      </div>

      <Button
        disabled={mutation.isPending}
        type="submit"
        className="
          mt-1 h-10 w-full rounded-xl
          bg-white text-sm font-semibold text-black
          hover:bg-zinc-200
          transition-all duration-200
        "
      >
         { mutation.isPending ? "Sending..." : "Send Reset Link"}
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </form>
  );
}