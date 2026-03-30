import { create } from "zustand";

interface AuthState {
  token: string | null;
  user: {
    id: string;
    email: string;
    role: "ADMIN" | "INSTRUCTOR" | "STUDENT";
    organizationId: string;
  } | null;
  tenantId: string | null;
  
  setAuth: (token: string, user: any) => void;
  setTenant: (tenantId: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: typeof window !== "undefined" ? localStorage.getItem("token") : null,
  user: typeof window !== "undefined" ? JSON.parse(localStorage.getItem("user") || "null") : null,
  tenantId: typeof window !== "undefined" ? localStorage.getItem("tenantId") : null,

  setAuth: (token, user) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("tenantId", user.organizationId);
      // Sync to cookie for edge middleware compatibility
      document.cookie = `token=${token}; path=/; max-age=604800; samesite=Lax`; 
    }
    set({ token, user, tenantId: user.organizationId });
  },

  setTenant: (tenantId) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("tenantId", tenantId);
    }
    set({ tenantId });
  },

  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      // Wipe cookie
      document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    }
    set({ token: null, user: null });
  },
}));
