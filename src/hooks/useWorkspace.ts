import { api } from "@/lib/api";

export function useWorkspace() {

    const createWorkspace = async (details: {
        name: string;
        address: string;
        contactEmail: string;
        timezone: string;
    }) => {
        // console.log(details)
        const data = await api.createWorkspace(details);
        return data
    };

    return {
        createWorkspace,
    };
}