// home page

"use client";
import Image from "next/image";
import { useUser } from "@/hooks/useUser";
import { useRouter } from "next/navigation";

export default function Home() {
  const { user, setUser } = useUser();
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
