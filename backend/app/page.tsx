"use client";

import { useState } from "react";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");

  const login = async () => {
    setMsg("Checking...");

    const res = await fetch("http://localhost:4000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, password: pass })
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("phone", data.phone);
      window.location.href = "/dashboard";
    } else {
      setMsg(data.msg || "Login Failed");
    }
  };

  const register = async () => {
    setMsg("Creating account...");

    const res = await fetch("http://localhost:4000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, password: pass })
    });

    const data = await res.json();

    setMsg(data.msg);
  };

  return (
    <main style={{
      background:"#0a0a0a",
      color:"white",
      height:"100vh",
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      fontFamily:"Arial"
    }}>
      <div style={{background:"#111",padding:30,width:320,borderRadius:10}}>
        <h2 style={{color:"#00ff88"}}>NEXVORA</h2>

        <input
          placeholder="Phone"
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
          style={{width:"100%",padding:10,marginTop:10}}
        />

        <input
          placeholder="Password"
          type="password"
          value={pass}
          onChange={(e)=>setPass(e.target.value)}
          style={{width:"100%",padding:10,marginTop:10}}
        />

        <button
          onClick={login}
          style={{
            width:"100%",
            marginTop:15,
            padding:10,
            background:"#00ff88",
            fontWeight:"bold"
          }}
        >
          Login
        </button>

        <button
          onClick={register}
          style={{
            width:"100%",
            marginTop:10,
            padding:10,
            background:"#333",
            color:"#00ff88",
            border:"1px solid #00ff88"
          }}
        >
          Create Account
        </button>

        <p style={{marginTop:10,color:"#888"}}>{msg}</p>
      </div>
    </main>
  );
}
