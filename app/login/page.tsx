"use client";

import { useState } from "react";

export default function Login() {
  const [u, setU] = useState("");
  const [p, setP] = useState("");

  const login = async () => {
    const res = await fetch("http://localhost:4000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: u, password: p }),
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("user", data.username);
      localStorage.setItem("token", data.token);
      window.location.href = "/dashboard";
    } else {
      alert(data.msg);
    }
  };

  return (
    <main style={{background:"#0a0a0a",color:"white",height:"100vh",display:"flex",justifyContent:"center",alignItems:"center"}}>
      <div style={{background:"#111",padding:30,borderRadius:12,width:300}}>
        <h2 style={{color:"#00ff88"}}>LOGIN</h2>

        <input placeholder="User" value={u} onChange={e=>setU(e.target.value)} style={{width:"100%",padding:10,marginTop:10}} />
        <input placeholder="Pass" type="password" value={p} onChange={e=>setP(e.target.value)} style={{width:"100%",padding:10,marginTop:10}} />

        <button onClick={login} style={{width:"100%",marginTop:15,padding:10,background:"#00ff88"}}>
          Login
        </button>
      </div>
    </main>
  );
}
