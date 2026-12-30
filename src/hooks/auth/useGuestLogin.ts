
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useMutation } from "@tanstack/react-query";
import { ApiError } from "@/lib/api-error";
import { getApiErrorMessage } from "@/lib/api-utils";


export function useGuestLogin() {

    const router = useRouter();
    return useMutation({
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
}