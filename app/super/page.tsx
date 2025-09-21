// path /super
"use client";
import React, { useState } from "react";
import { useUser } from "@/hooks/useUser";
import { useRouter } from "next/navigation";

export default function Page() {
  const { user, setUser } = useUser();
  const router = useRouter();
  const changeAge = () => {
    setUser({
      name: "kjh",
      age: 22,
    });
  };
  return (
    <div>
      this is the data of user
    | name : {user?.name} | age :  {user?.age}
      <button className="mx-2 border border-white" onClick={() => changeAge()}>
        ageeeee
      </button>
      <button
        className="border border-white text-white"
        onClick={() => {
          router.push("/");
        }}
      >
        change route
      </button>
    </div>
  );
}
