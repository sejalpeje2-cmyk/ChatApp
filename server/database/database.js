const Database = require("better-sqlite3");

const db = new Database("./chat.db");

console.log("✅ SQLite Database Connected");


db.prepare(`
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL,
  message TEXT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
`).run();


module.exports = db;