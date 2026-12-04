import { create } from "zustand";

interface LoginState {
    email: string;
    remember: boolean;
    message: string;
    color: string;

    setEmail: (value: string) => void;
    setRemember: (value: boolean) => void;
    setMessage: (value: string) => void;
    setColor: (value: string) => void;
}

export const useLoginStore = create<LoginState>()((set) => ({
    email: "",
    remember: false,
    message: "",
    color: "",

    setEmail: (value) => set({ email: value }),
    setRemember: (value) => set({ remember: value }),
    setMessage: (value) => set({ message: value }),
    setColor: (value) => set({ color: value }),
}));
