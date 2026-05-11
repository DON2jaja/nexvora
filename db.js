const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./nexvora.db");

db.run(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  phone TEXT UNIQUE,
  password TEXT
)
`);

module.exports = db;
