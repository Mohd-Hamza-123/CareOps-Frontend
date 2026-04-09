const BASE_URL = "http://localhost:8000/api/users"; // change if needed

export const api = {
  login: async (data: { email: string; password: string }) => {
    const res = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include", // important for cookies
      body: JSON.stringify(data),
    });
    return res.json();
  },

  register: async (data: { name: string; email: string; password: string }) => {
    const res = await fetch(`${BASE_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(data),
    });
    return res.json();
  },

  logout: async () => {
    const res = await fetch(`${BASE_URL}/logout`, {
      method: "POST",
      credentials: "include",
    });
    return res.json();
  },

  getMe: async () => {
    const res = await fetch(`${BASE_URL}/me`, {
      method: "GET",
      credentials: "include",
    });
    return res.json();
  },
};