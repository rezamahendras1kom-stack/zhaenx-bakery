const mysql = require("mysql2");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.MYSQLHOST,
  port: process.env.MYSQLPORT || 3306,
  user: process.env.MYSQLUSER || "root",
  password: process.env.MYSQLPASSWORD,
  database: process.env.MYSQLDATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  // ⛔ HAPUS atau KOMENTARI bagian ssl untuk lokal
  // ssl: { minVersion: 'TLSv1.2', rejectUnauthorized: true }
});

const db = pool.promise();

(async () => {
  try {
    const [rows] = await db.query("SELECT 1 AS ok");
    if (rows[0].ok === 1)
      console.log("✅ Database terhubung:", process.env.DB_NAME);
  } catch (err) {
    console.error("❌ Gagal konek database:", err.message);
  }
})();

module.exports = db;
