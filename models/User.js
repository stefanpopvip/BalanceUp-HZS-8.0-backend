const db = require("../config/db");

// kreiranje users tabele
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = {
  createUser: (email, password, callback) => {
    const sql = `INSERT INTO users (email, password) VALUES (?, ?)`;
    db.run(sql, [email, password], callback);
  },

  findUserByEmail: (email, callback) => {
    const sql = `SELECT * FROM users WHERE email = ?`;
    db.get(sql, [email], callback);
  },

  updateUser: (id, email, callback) => {
  const sql = `UPDATE users SET email = ? WHERE id = ?`;
  db.run(sql, [email, id], callback);
}

};
