const mysql = require("mysql2/promise");

const db = mysql.createPool({
    socketPath: "/tmp/mysql.sock",
    user: "patient_app",
    password: process.env.DB_PASSWORD,
    database: "patient_records"
});

module.exports = db;