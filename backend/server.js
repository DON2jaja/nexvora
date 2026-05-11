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

// 🟢 قراءة البيانات
const getUsers = () => {
  if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, "[]");
  return JSON.parse(fs.readFileSync(DB_FILE));
};

// 🟢 حفظ البيانات
const saveUsers = (data) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// ================= REGISTER =================
app.post("/register", async (req, res) => {
  const { phone, password } = req.body;

  let users = getUsers();

  const exists = users.find(u => u.phone === phone);
  if (exists) return res.json({ msg: "Phone already exists" });

  const hashed = await bcrypt.hash(password, 10);

  users.push({ phone, password: hashed });

  saveUsers(users);

  res.json({ msg: "User created" });
});

// ================= LOGIN =================
app.post("/login", async (req, res) => {
  const { phone, password } = req.body;

  let users = getUsers();

  const user = users.find(u => u.phone === phone);
  if (!user) return res.json({ msg: "User not found" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.json({ msg: "Wrong password" });

  const token = jwt.sign({ phone }, SECRET, { expiresIn: "7d" });

  res.json({ token, phone });
});

app.listen(4000, () => {
  console.log("NEXVORA BACKEND RUNNING 🚀");
});
