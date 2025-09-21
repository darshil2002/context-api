//userProvider.tsx
"use client";

import { User } from "@/types/user";
import { UserContext } from "./userContext";
import { useState } from "react";

interface UserProviderProps {
  children: React.ReactNode;
}

export const UserProvider = ({ children }: UserProviderProps) => {
  const [user, setUser] = useState<User | null>(null);

  return (
   <UserContext.Provider value={{user,setUser}}  >
    {children}
   </UserContext.Provider>
  )
};

export default UserProvider;
