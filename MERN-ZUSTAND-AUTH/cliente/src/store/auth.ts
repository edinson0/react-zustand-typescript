import { create } from 'zustand';
import { persist} from 'zustand/middleware';

type State = {
    token: string | null;
    profile: any | null;
    isAuthenticated: boolean;
}

type Actions = {
    setToken: (token: string) => void;
    setProfile: (profile: any) => void;
    logout: () => void;
}

const useAuthStore = create(persist<State & Actions>(
    (set) => ({
        token: "",
        profile: null,
        isAuthenticated: false,
        setToken: (token: string) => set((state) => ({ ...state, token, isAuthenticated: !!token })),
        setProfile: (profile: any) => set((state) => ({ ...state, profile })),  
        logout: () => set(() => ({ token: "", profile: null, isAuthenticated: false })),
    }), {
    name: 'auth',
    }
));

export default useAuthStore;