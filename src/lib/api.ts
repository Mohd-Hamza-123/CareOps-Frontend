
import { CreateFormType, Field } from "@/types";

import { ApiError } from "./api-error";

export const handleResponse = async (res: Response) => {
  const data = await res.json().catch(() => null);
  console.log(data)
  console.log(res.ok)
  if (!res.ok) {
    throw new ApiError(
      data?.message || "Something went wrong",
      res.status,
      data?.errors
    );
  }

  return data;
};

export const api = {

  guest: async () => {

    const res = await fetch(`/api/users/guest`, {
      method: "POST",
      credentials: "include",
    });

    return handleResponse(res);
  },
  login: async (data: { email: string; password: string }) => {
    const res = await fetch(`/api/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(data),
    });

    return handleResponse(res);
  },

  register: async (data: { name: string; email: string; password: string }) => {
    const res = await fetch(`/api/users/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(data),
    });

    return handleResponse(res);
  },

  logout: async () => {
    const res = await fetch(`/api/users/logout`, {
      method: "POST",
      credentials: "include",
    });

    return handleResponse(res);
  },
  forgotPassword: async (data: { email: string }) => {

    const res = await fetch(`/api/users/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ password: data }),
    });

    return handleResponse(res);

  },
  resetPassword: async (data: { password: string; token: string }) => {
    const res = await fetch(`/api/users/reset-password/${data.token}`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: data.password }),
    });

    return handleResponse(res);
  },

  getMe: async () => {
    const res = await fetch(`/api/users/me`, {
      method: "GET",
      credentials: "include",
    });

    return handleResponse(res);
  },

  createWorkspace: async (data: {
    name: string;
    address: string;
    contactEmail: string;
    timezone: string;
  }) => {
    const res = await fetch(`/api/workspaces`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(data),
    });

    return handleResponse(res);
  },

  getWorkspace: async () => {
    const res = await fetch(`/api/workspaces`, {
      method: "GET",
      credentials: "include",
    });

    return handleResponse(res);
  },

  deleteWorkspace: async (id: number) => {
    const res = await fetch(`/api/workspaces/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    return handleResponse(res);
  },

  getCommunicationChannels: async (workspaceId: number) => {
    const res = await fetch(
      `/api/workspaces/${workspaceId}/communication-channels`,
      {
        credentials: "include",
      }
    );

    return handleResponse(res);
  },

  createCommunicationChannel: async (data: {
    isActive: boolean;
    type: string;
    workspaceId: number;
  }) => {
    const res = await fetch(
      `/api/workspaces/${data.workspaceId}/communication-channels`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      }
    );

    return handleResponse(res);
  },

  getForm: async (workspaceId: number, type: "CONTACT" | "BOOKING") => {
    const res = await fetch(
      `/api/workspaces/${workspaceId}/forms?type=${type}`,
      {
        credentials: "include",
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return handleResponse(res);
  },

  createForm: async (data: CreateFormType) => {
    const { workspaceId, channelId, serviceId, name, autoReply, type } = data;

    const res = await fetch(`/api/workspaces/${workspaceId}/forms`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        communicationChannelId: channelId,
        name,
        autoReply,
        type,
        serviceId,
      }),
    });

    return handleResponse(res);
  },

  getFormFields: async (workspaceId: number, formId: number) => {
    const res = await fetch(
      `/api/workspaces/${workspaceId}/forms/${formId}/form-fields`,
      {
        credentials: "include",
      }
    );

    return handleResponse(res);
  },

  createFormField: async ({
    workspaceId,
    formId,
    field,
  }: {
    workspaceId: number;
    formId: number;
    field: Field;
  }) => {
    const res = await fetch(
      `/api/workspaces/${workspaceId}/forms/${formId}/form-fields`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(field),
      }
    );

    return handleResponse(res);
  },

  getServices: async (workspaceId: number) => {
    const res = await fetch(
      `/api/workspaces/${workspaceId}/services`,
      {
        credentials: "include",
      }
    );

    return handleResponse(res);
  },

  createService: async (workspaceId: number, data: any) => {
    const res = await fetch(
      `/api/workspaces/${workspaceId}/services`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ ...data, workspaceId }),
      }
    );

    return handleResponse(res);
  },
};
