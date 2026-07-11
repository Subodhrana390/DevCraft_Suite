export type UserRole = "guest" | "client" | "developer" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  phone?: string;
  company?: string;
}
