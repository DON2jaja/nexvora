"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [user, setUser] = useState("");

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (!u) window.location.href = "/login";
    setUser(u || "");
  }, []);

  return (
    <main style={{background:"#0a0a0a",color:"white",minHeight:"100vh",padding:20}}>
      <h1 style={{color:"#00ff88"}}>Welcome {user}</h1>
      <div style={{background:"#111",padding:20,borderRadius:12,marginTop:20}}>
        <h2>Balance</h2>
        <h1 style={{color:"#00ff88"}}>$25,600</h1>
      </div>
    </main>
  );
}
