//use user hook
import { useContext } from "react";
import { UserContext } from "@/contexts/userContext";

// this is the function that will be used to read the context
export const useUser = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("Error in providing User Context");
  }
  return context;
};
