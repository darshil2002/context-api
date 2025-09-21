// home page

"use client";
import Image from "next/image";
import { useUser } from "@/hooks/useUser";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchCars } from "@/lib/api";

export default function Home() {
  const { user, setUser } = useUser();

  const { data, error, isLoading } = useQuery({
    queryKey: ["cars"],
    queryFn: fetchCars,
  });
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error occurred: {(error as Error).message}</div>;    
  console.log(data);
  const router = useRouter();
  const changeAge = () => {
    console.log("in...");
      setUser({ age: 34, name: "darshil jadav" });
  };
  return (
    <div>
      <button className="border border-white p-4" onClick={() => changeAge()}>
        press me to change the name
      </button>
      <button className="border border-white p-4" onClick={() => router.push("/super")}>
        change route
      </button>
      {user ? <div> name : {user.name} | age= {user.age}</div> : <div>no data</div>}
    </div>
  );
}
