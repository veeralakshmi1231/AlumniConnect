const mysql = require("mysql2");
require("dotenv").config();

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.log("Database Connection Failed");
    console.log(err);
  } else {
    console.log("MySQL Connected");

    const createUsersTable = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        fullname VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(30) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    const createProfilesTable = `
      CREATE TABLE IF NOT EXISTS profiles (
        user_id INT PRIMARY KEY,
        course VARCHAR(255) DEFAULT '',
        college VARCHAR(255) DEFAULT '',
        location VARCHAR(255) DEFAULT '',
        skills TEXT,
        about TEXT,
        profile_image MEDIUMTEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        CONSTRAINT fk_profiles_user
          FOREIGN KEY (user_id) REFERENCES users(id)
          ON DELETE CASCADE
      )
    `;

    db.query(createUsersTable, (userErr) => {
      if (userErr) {
        console.log("Users table setup failed");
        console.log(userErr);
      } else {
        console.log("Users table ready");

        db.query(createProfilesTable, (profileErr) => {
          if (profileErr) {
            console.log("Profiles table setup failed");
            console.log(profileErr);
          } else {
            console.log("Profiles table ready");
            db.query("ALTER TABLE profiles MODIFY profile_image MEDIUMTEXT", (alterErr) => {
              if (alterErr) {
                console.log("Profile image column update skipped");
                console.log(alterErr);
              }
            });
          }
        });
      }
    });
  }
});

module.exports = db;
