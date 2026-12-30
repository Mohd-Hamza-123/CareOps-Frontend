import { ApiError } from "@/lib/api-error";
import { getApiErrorMessage } from "@/lib/api-utils";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useResetPassword() {
    const router = useRouter();
    return useMutation({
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
}