const db = require("../config/db");

// kreiranje checkins tabele
db.run(`
  CREATE TABLE IF NOT EXISTS checkins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    mood TEXT,
    goals TEXT,
    stress_level_input TEXT,
    answers TEXT,
    activity_minutes INTEGER,
    stress_score INTEGER,
    stress_result TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  )
`);

// Lightweight migration: if the table already exists (older versions), add missing columns.
db.all(`PRAGMA table_info(checkins)`, [], (err, cols) => {
  if (err) return;
  const names = (cols || []).map((c) => c.name);
  if (!names.includes("answers")) {
    db.run(`ALTER TABLE checkins ADD COLUMN answers TEXT`);
  }
});

module.exports = {
  createCheckin: (data, callback) => {
    const {
      user_id,
      mood,
      goals,
      stress_level_input,
      answers,
      activity_minutes,
      stress_score,
      stress_result
    } = data;

    const sql = `
      INSERT INTO checkins
      (user_id, mood, goals, stress_level_input, answers, activity_minutes, stress_score, stress_result)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(
      sql,
      [
        user_id,
        mood,
        goals,
        stress_level_input,
        answers,
        activity_minutes,
        stress_score,
        stress_result
      ],
      callback
    );
  },

  getCheckinsByUser: (user_id, callback) => {
    const sql = `
      SELECT * FROM checkins
      WHERE user_id = ?
      ORDER BY created_at DESC
    `;
    db.all(sql, [user_id], callback);
  },

  deleteCheckin: (id, callback) => {
    const sql = `DELETE FROM checkins WHERE id = ?`;
    db.run(sql, [id], callback);
  }
};



