import { api } from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const useLogout = () => {

    const router = useRouter();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: api.logout,
        onSuccess: (data) => {
            router.push("/")
            console.log(data)
            queryClient.clear() // queryClient.clear() wipes everything in React Query
        },
        onError: (error) => {
            console.error(error)
            toast.error(error?.message || "Something went wrong")
        }
    })
};