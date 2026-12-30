import { toast } from "sonner";
import { api } from "@/lib/api";
import { queryKeys } from "@/lib/query-keys";
import { User } from "@/types";
import { ApiError } from "@/lib/api-error";
import { getApiErrorMessage } from "@/lib/api-utils";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";


export function useLogin() {

    const router = useRouter();
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: api.login,
        onSuccess: (data) => {
            // console.log(data)
            queryClient.setQueryData<User>(queryKeys.auth.me, data.user)
            router.push("/dashboard");
        },
        onError: (error: unknown) => {
            toast.error(
                error instanceof ApiError
                    ? getApiErrorMessage(error)
                    : "An unexpected error occurred. Please try again later."
            );
        },
    });
}