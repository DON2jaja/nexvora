"use client";

import { useState } from "react";

const API = "http://localhost:4000";

export default function Home() {
  const [phone, setPhone] = useState("");
  const [pass, setPass] = useState("");
  const [mode, setMode] = useState("login");
  const [msg, setMsg] = useState("");

  const submit = async () => {
    setMsg("Loading...");

    const res = await fetch(`${API}/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        phone,
        password: pass
      })
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("phone", data.phone);
      setMsg("Login Success 🚀");
    } else {
      setMsg(data.msg);
    }
  };

  return (
    <main style={{
      background: "#0a0a0a",
      color: "white",
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <div style={{ background: "#111", padding: 30, borderRadius: 12, width: 320 }}>

        <h2 style={{ color: "#00ff88" }}>
          {mode === "login" ? "LOGIN" : "REGISTER"}
        </h2>

        <input
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ width: "100%", padding: 10, marginTop: 10 }}
        />

        <input
          placeholder="Password"
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          style={{ width: "100%", padding: 10, marginTop: 10 }}
        />

        <button
          onClick={submit}
          style={{
            width: "100%",
            marginTop: 15,
            padding: 10,
            background: "#00ff88",
            border: 0
          }}
        >
          Submit
        </button>

        <p style={{ marginTop: 10, color: "#888" }}>{msg}</p>

        <button
          onClick={() =>
            setMode(mode === "login" ? "register" : "login")
          }
          style={{
            marginTop: 10,
            background: "transparent",
            border: "1px solid #00ff88",
            color: "#00ff88",
            padding: 8,
            width: "100%"
          }}
        >
          Switch
        </button>

      </div>
    </main>
  );
}
