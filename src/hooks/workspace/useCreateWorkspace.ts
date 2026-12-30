import { toast } from "sonner";
import { api } from "@/lib/api";
import { ApiError } from "@/lib/api-error";
import { useRouter } from "next/navigation";
import { getApiErrorMessage } from "@/lib/api-utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateWorkspace() {

    const router = useRouter();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: api.createWorkspace,

        onSuccess: (data) => {

            queryClient.setQueryData(["workspace"], data);
            toast.success(data?.message || "Workspace created successfully");
            if (!data?.workspaceId) return;
            router.push(`/workspace/${data.workspaceId}/setup-communication`);
        },

        onError: (error: Error) => {
            toast.error(
                error instanceof ApiError
                    ? getApiErrorMessage(error)
                    : "An unexpected error occurred. Please try again later."
            );
        },
    });
}