import Image from "next/image";
import React, { useState } from 'react';


export default function Home() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("")

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      
      <div className="text-xl font-bold">
        Welcome to CCC's internal Member Availability scheduler. Please sign in below
      </div>

      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="email"
        value={password}
        onChange={(e) => setEmail(e.target.value)}
      />

      

    </div>
  );
}
