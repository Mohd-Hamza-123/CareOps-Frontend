import { api } from "@/lib/api";
import { queryKeys } from "@/lib/query-keys";
import { useQuery } from "@tanstack/react-query";

export const useMe = () => {
    return useQuery({
        queryKey: queryKeys.auth.me,
        queryFn: api.getMe,
        retry: false,
        staleTime: 5 * 60 * 1000,
    });
};