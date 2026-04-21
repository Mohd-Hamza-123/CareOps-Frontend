import { api } from "@/lib/api";

function useCommunication() {

    const createCommunicationChannel = async (details: {
        isActive: boolean;
        type: string;
        workspaceId: number;
    }) => {
        // console.log(details)
        const data = await api.createCommunicationChannel(details);
        return data
    }

    return {
        createCommunicationChannel
    }
}

export default useCommunication