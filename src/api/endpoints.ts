export const endpoints = {
  auth: { login: "/auth/login", register: "/auth/register" },
  doctors: { all: "/doctors", byId: (id: string) => `/doctors/${id}` },
} as const;
