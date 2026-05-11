#!/bin/bash

echo "🧹 Cleaning..."
rm -rf node_modules package-lock.json

echo "📦 Installing packages..."
npm install express cors jsonwebtoken bcryptjs

echo "🗄 Creating DB file..."
cat > db.json << 'DB'
[]
DB

echo "⚙ Creating server..."
cat > server.js << 'SRV'
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = "nexvora_secret";

const DB_FILE = "db.json";

const getUsers = () => JSON.parse(fs.readFileSync(DB_FILE));
const saveUsers = (data) => fs.writeFileSync(DB_FILE, JSON.stringify(data));

// REGISTER
app.post("/register", async (req, res) => {
  const { phone, password } = req.body;

  let users = getUsers();

  if (users.find(u => u.phone === phone)) {
    return res.json({ msg: "Phone exists" });
  }

  const hashed = await bcrypt.hash(password, 10);

  users.push({ phone, password: hashed });

  saveUsers(users);

  res.json({ msg: "User created" });
});

// LOGIN
app.post("/login", async (req, res) => {
  const { phone, password } = req.body;

  let users = getUsers();

  const user = users.find(u => u.phone === phone);
  if (!user) return res.json({ msg: "Not found" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.json({ msg: "Wrong password" });

  const token = jwt.sign({ phone }, SECRET, { expiresIn: "7d" });

  res.json({ token, phone });
});

app.listen(4000, () => {
  console.log("NEXVORA BACKEND RUNNING 🚀");
});
SRV

echo "✅ DONE! Run: node server.js"
