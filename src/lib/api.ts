import { env } from "@/env";


const BASE_URL = env.BASE_URL;

const handleResponse = async (res: Response) => {
  let data;

  try {
    data = await res.json();
  } catch {
    throw new Error("Invalid server response");
  }
  // console.log(data)
  if (!res.ok) {
    // API error (NOT network)
    throw new Error(data?.message || "Something went wrong");
  }

  return data;
};

export const api = {
  login: async (data: { email: string; password: string }) => {
    try {
      const res = await fetch(`${BASE_URL}/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });
      // console.log(res)
      return await handleResponse(res);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      throw new Error(message);
    }
  },

  register: async (data: { name: string; email: string; password: string }) => {
    try {
      const res = await fetch(`${BASE_URL}/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });

      return await handleResponse(res);
    } catch {
      throw new Error("Network error. Please check your connection.");
    }
  },

  logout: async () => {
    try {
      const res = await fetch(`${BASE_URL}/users/logout`, {
        method: "POST",
        credentials: "include",
      });

      return await handleResponse(res);
    } catch {
      throw new Error("Network error. Please check your connection.");
    }
  },

  getMe: async () => {
    try {
      const res = await fetch(`${BASE_URL}/users/me`, {
        method: "GET",
        credentials: "include",
      });
      return await handleResponse(res);
    } catch {
      throw new Error("Network error. Please check your connection.");
    }
  },
  createWorkspace: async (data: {
    name: string;
    address: string;
    contactEmail: string;
    timezone: string;
  }) => {
    try {
      const res = await fetch(`${BASE_URL}/workspaces`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });

      return await handleResponse(res);
    } catch {
      throw new Error("Network error. Please check your connection.");
    }
  },
  getWorkspace: async () => {
    try {
      const res = await fetch(`${BASE_URL}/workspaces`, {
        method: "GET",
        credentials: "include",
      });
      return await handleResponse(res);
    } catch (error) {
      console.error(error)
      throw new Error("Network error. Please check your connection.");
    }
  },
  createCommunicationChannel: async (data: {
    isActive: boolean;
    type: string;
    workspaceId: number;
  }) => {
    try {
      const res = await fetch(`${BASE_URL}/workspaces/${data.workspaceId}/communication-channels`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data)
      })
      return await handleResponse(res)
    } catch (error) {
      console.log(error)
      throw new Error("Network error. Please check your connection.");
    }

  }
};