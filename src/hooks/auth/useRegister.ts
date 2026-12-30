import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";
import { ApiError } from "@/lib/api-error";
import { getApiErrorMessage } from "@/lib/api-utils";


const useRegister = () => {

    const router = useRouter();

    return useMutation({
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
}

export { useRegister };