import { create } from "zustand";
import { User, UserRole } from "../types";
import { supabase } from "../lib/supabase";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  init: () => Promise<void>;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  init: async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const metadata = session.user.user_metadata || {};
        set({
          user: {
            id: session.user.id,
            name: metadata.name || session.user.email?.split("@")[0] || "User",
            email: session.user.email || "",
            role: metadata.role || "client",
            company: metadata.company || "",
            avatar: metadata.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
          },
          isAuthenticated: true,
          isLoading: false
        });
      } else {
        set({ user: null, isAuthenticated: false, isLoading: false });
      }
    } catch (e) {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }

    // Subscribe to auth state changes to auto-update the Zustand store
    supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const metadata = session.user.user_metadata || {};
        set({
          user: {
            id: session.user.id,
            name: metadata.name || session.user.email?.split("@")[0] || "User",
            email: session.user.email || "",
            role: metadata.role || "client",
            company: metadata.company || "",
            avatar: metadata.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
          },
          isAuthenticated: true,
          isLoading: false
        });
      } else {
        set({ user: null, isAuthenticated: false, isLoading: false });
      }
    });
  },

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      if (error) throw error;
      if (data.user) {
        const metadata = data.user.user_metadata || {};
        set({
          user: {
            id: data.user.id,
            name: metadata.name || data.user.email?.split("@")[0] || "User",
            email: data.user.email || "",
            role: metadata.role || "client",
            company: metadata.company || "",
            avatar: metadata.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
          },
          isAuthenticated: true,
          isLoading: false
        });
        return true;
      }
    } catch (err) {
      console.error("Zustand login failed", err);
    }
    set({ isLoading: false });
    return false;
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.error(e);
    }
    set({
      user: null,
      isAuthenticated: false,
      isLoading: false
    });
  },

  updateProfile: (data: Partial<User>) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...data } : null
    }));
  }
}));
