"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const p = localStorage.getItem("phone");

    // 🔐 حماية: إذا ماكو توكن يرجع للصفحة الرئيسية
    if (!token) {
      window.location.href = "/";
      return;
    }

    setPhone(p || "");
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("phone");
    window.location.href = "/";
  };

  return (
    <main style={{
      background: "#0a0a0a",
      color: "white",
      minHeight: "100vh",
      padding: 20,
      fontFamily: "Arial"
    }}>
      <h1 style={{ color: "#00ff88" }}>Dashboard 🚀</h1>

      <p>Welcome: {phone}</p>

      <div style={{
        marginTop: 20,
        background: "#111",
        padding: 20,
        borderRadius: 10
      }}>
        <h3>Account</h3>
        <p>Status: Active 🔥</p>
        <p>Balance: $0.00 (demo)</p>
      </div>

      <button
        onClick={logout}
        style={{
          marginTop: 20,
          padding: 10,
          background: "red",
          color: "white",
          border: 0,
          borderRadius: 5
        }}
      >
        Logout
      </button>
    </main>
  );
}
