import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { ApiError } from "@/lib/api-error";
import { getApiErrorMessage } from "@/lib/api-utils";


export function useForgotPassword() {
    return useMutation({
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
}