import { create } from "zustand";

type User = {
    id: number;
    name: string;
    email: string;
    role: "ADMIN" | "MANAGER" | "CASHIER";
};

type AuthState = {
    user: User | null;
    setUser: (user: User | null) => void;
    logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
    user: null,

    setUser: (user) => set({ user }),

    logout: () => set({ user: null }),
}));