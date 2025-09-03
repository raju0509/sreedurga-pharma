const fs = require('fs');
const path = require('path');
const pool = require('../db');   // we already made db.js

(async () => {
  try {
    // Read schema.sql
    const schema = fs.readFileSync(path.join(__dirname, '../schema.sql'), 'utf-8');
    const queries = schema.split(';').map(q => q.trim()).filter(q => q.length);

    // Get DB connection
    const conn = await pool.getConnection();
    for (let q of queries) {
      await conn.query(q);
    }
    conn.release();

    console.log("✅ Database initialized successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error initializing DB:", err);
    process.exit(1);
  }
})();

