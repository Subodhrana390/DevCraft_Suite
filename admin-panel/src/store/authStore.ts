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
      const authUrl = process.env.NEXT_PUBLIC_AUTH_URL || "http://localhost:3003";
      signOut({ callbackUrl: `${authUrl}/logout` });
    },

    updateProfile: (data: Partial<User>) => {
      console.log("Updating profile in auth-service...", data);
    }
  };
};
