//userContext.tsx
import { User } from "@/types/user";
import { createContext } from "react";

export interface UserContext {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<UserContext["user"]>>;
}

export const UserContext = createContext<UserContext | undefined>(undefined);
