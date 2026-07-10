import { useSession, signIn, signOut } from "next-auth/react";
import { User, UserRole } from "../types";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: () => void;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

export const useAuthStore = (): AuthState => {
  const { data: session, status } = useSession();

  return {
    // @ts-ignore
    user: session?.user ? {
      ...session.user,
      // @ts-ignore
      role: session.user.role as UserRole
    } : null,
    isAuthenticated: status === "authenticated",
    isLoading: status === "loading",

    login: () => {
      signIn("auth-service");
    },

    logout: () => {
      signOut({ callbackUrl: "http://localhost:3003/logout?redirect_uri=http://localhost:3000/login" });
    },

    updateProfile: (data: Partial<User>) => {
      // Stub for future API call to update profile
      console.log("Updating profile in auth-service...", data);
    }
  };
};
