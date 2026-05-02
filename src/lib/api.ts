import { env } from "@/env";
import { Field } from "@/types";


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
  deleteWorkspace: async (id: number) => {
    try {
      const res = await fetch(`${BASE_URL}/workspaces/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      return await handleResponse(res);
    } catch (error) {
      console.error(error)
      const message = error instanceof Error ? error.message : "Something went wrong";
      throw new Error(message);
    }
  },
  getCommunicationChannels: async (workspaceId: number) => {
    try {
      const res = await fetch(`${BASE_URL}/workspaces/${workspaceId}/communication-channels`, {
        credentials: 'include'
      })
      return await handleResponse(res)
    } catch (error) {
      console.error(error)
      const message = error instanceof Error ? error.message : "Something went wrong";
      throw new Error(message);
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
      return await handleResponse(res);
    } catch (error) {
      console.log(error)
      const message = error instanceof Error ? error.message : "Something went wrong";
      throw new Error(message);
    }

  },
  getContactForm: async (workspaceId: number) => {
    try {
      const res = await fetch(`${BASE_URL}/workspaces/${workspaceId}/contact-forms`, {
        credentials: 'include'
      })
      return await handleResponse(res)
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong";
      console.log(message)
      throw new Error(message);
    }
  },
  createContactForm: async (workspaceId: number, communicationChannelId: number, name: string, autoReply: boolean,formType : string) => {
    try {
      const res = await fetch(`${BASE_URL}/workspaces/${workspaceId}/contact-forms`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ communicationChannelId, name, autoReply , formType })
      })
      return await handleResponse(res)
    } catch (error) {
      console.error(error)
      const message = error instanceof Error ? error.message : "Something went wrong";
      throw new Error(message);
    }
  },
  getFormFields: async (workspaceId: number, formId: number) => {
    try {
      const res = await fetch(`${BASE_URL}/workspaces/${workspaceId}/contact-forms/${formId}/form-fields`, {
        credentials: 'include'
      })
      return await handleResponse(res)
    } catch (error) {
      console.error(error)
      const message = error instanceof Error ? error.message : "Something went wrong";
      throw new Error(message);
    }
  },
  createContactFormField : async({workspaceId, formId, field}: {workspaceId: number, formId: number, field: Field}) => {
    try {
      const res = await fetch(`${BASE_URL}/workspaces/${workspaceId}/contact-forms/${formId}/form-fields`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(field)
      })
      return await handleResponse(res)
    } catch (error) {
      console.error(error)
      const message = error instanceof Error ? error.message : "Something went wrong";
      throw new Error(message);
    }
  },
}