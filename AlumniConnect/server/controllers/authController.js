const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

const createToken = (user) =>
  jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET || "alumniconnect-dev-secret",
    { expiresIn: "1d" }
  );

const emptyProfile = {
  course: "",
  college: "",
  location: "",
  skills: "",
  about: "",
  profile_image: "",
};

const registerUser = async (req, res) => {
  const { fullname, email, password, role } = req.body;

  if (!fullname || !email || !password || !role) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  db.query("SELECT id FROM users WHERE email = ?", [email], async (err, existing) => {
    if (err) {
      return res.status(500).json({ message: "Registration Failed" });
    }

    if (existing.length > 0) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const sql =
      "INSERT INTO users (fullname, email, password, role) VALUES (?, ?, ?, ?)";

    db.query(sql, [fullname, email, hashedPassword, role], (insertErr, result) => {
      if (insertErr) {
        return res.status(500).json({ message: "Registration Failed" });
      }

      db.query(
        "INSERT INTO profiles (user_id, course, college, location, skills, about, profile_image) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [
          result.insertId,
          emptyProfile.course,
          emptyProfile.college,
          emptyProfile.location,
          emptyProfile.skills,
          emptyProfile.about,
          emptyProfile.profile_image,
        ],
        (profileErr) => {
          if (profileErr) {
            return res.status(500).json({ message: "Profile creation failed" });
          }

          res.status(201).json({ message: "User and profile created successfully" });
        }
      );
    });
  });
};

const loginUser = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Login Failed" });
    }

    if (result.length === 0) {
      return res.status(401).json({ message: "Invalid Email or Password" });
    }

    const user = result[0];
    const hasHashedPassword = String(user.password).startsWith("$2");
    const isValid = hasHashedPassword
      ? await bcrypt.compare(password, user.password)
      : password === user.password;

    if (!isValid) {
      return res.status(401).json({ message: "Invalid Email or Password" });
    }

    if (!hasHashedPassword) {
      const upgradedPassword = await bcrypt.hash(password, 10);
      db.query("UPDATE users SET password = ? WHERE email = ?", [upgradedPassword, email]);
    }

    res.json({
      message: "Login Successful",
      token: createToken(user),
      user: {
        fullname: user.fullname,
        email: user.email,
        role: user.role,
      },
    });
  });
};

const updateProfile = (req, res) => {
  const { email, fullname, course, college, location, skills, about, profile_image } = req.body;

  if (!email || !fullname) {
    return res.status(400).json({ message: "Email and full name are required" });
  }

  db.query("SELECT id FROM users WHERE email = ?", [email], (findErr, users) => {
    if (findErr) {
      return res.status(500).json({ message: "Profile Update Failed" });
    }

    if (users.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const userId = users[0].id;

    db.query("UPDATE users SET fullname = ? WHERE email = ?", [fullname, email], (userErr) => {
      if (userErr) {
        return res.status(500).json({ message: "Profile Update Failed" });
      }

      const profileSql = `
        INSERT INTO profiles (user_id, course, college, location, skills, about, profile_image)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          course = VALUES(course),
          college = VALUES(college),
          location = VALUES(location),
          skills = VALUES(skills),
          about = VALUES(about),
          profile_image = VALUES(profile_image)
      `;

      db.query(
        profileSql,
        [userId, course || "", college || "", location || "", skills || "", about || "", profile_image || ""],
        (profileErr) => {
          if (profileErr) {
            return res.status(500).json({ message: "Profile Update Failed" });
          }
          res.json({ message: "Profile Updated Successfully" });
        }
      );
    });
  });
};

const getProfile = (req, res) => {
  const email = req.params.email;

  db.query(
    `SELECT
      users.id,
      users.fullname,
      users.email,
      users.role,
      COALESCE(profiles.course, '') AS course,
      COALESCE(profiles.college, '') AS college,
      COALESCE(profiles.location, '') AS location,
      COALESCE(profiles.skills, '') AS skills,
      COALESCE(profiles.about, '') AS about,
      COALESCE(profiles.profile_image, '') AS profile_image
    FROM users
    LEFT JOIN profiles ON profiles.user_id = users.id
    WHERE users.email = ?`,
    [email],
    (err, result) => {
      if (err) return res.status(500).json({ message: "Error" });
      if (result.length === 0) return res.status(404).json({ message: "Profile not found" });
      res.json(result[0]);
    }
  );
};

const getAllUsers = (req, res) => {
  db.query(
    `SELECT
      users.fullname,
      users.email,
      users.role,
      COALESCE(profiles.course, '') AS course,
      COALESCE(profiles.college, '') AS college,
      COALESCE(profiles.location, '') AS location,
      COALESCE(profiles.skills, '') AS skills,
      COALESCE(profiles.profile_image, '') AS profile_image
    FROM users
    LEFT JOIN profiles ON profiles.user_id = users.id
    WHERE users.role = 'Alumni'`,
    (err, result) => {
      if (err) return res.status(500).json({ message: "Server error" });
      res.json(result);
    }
  );
};

module.exports = { registerUser, loginUser, updateProfile, getProfile, getAllUsers };
