# 🎓 AlumniConnect

A full-stack web application that bridges the gap between students and alumni — enabling mentorship, job opportunities, and professional networking all in one platform.

---

## 📌 Features

- 🔐 **Authentication** — Secure Register & Login with JWT + bcrypt password hashing
- 🏠 **Dashboard** — Personalized welcome with activity summary
- 👥 **Alumni Directory** — Browse and search alumni profiles
- 💼 **Job Board** — Explore and apply for jobs & internships posted by alumni
- 🤝 **Mentorship** — Request mentors based on expertise and field
- 👤 **Profile** — View and edit your personal profile
- 🔔 **Notifications** — Stay updated with latest alerts
- 📬 **Contact** — Send messages to the admin team
- 🔒 **Protected Routes** — Pages accessible only after login

---

## 🛠️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React 19, React Router v7, Vite   |
| Backend    | Node.js, Express.js               |
| Database   | MySQL (mysql2)                    |
| Auth       | JWT (jsonwebtoken), bcryptjs      |
| Styling    | Custom CSS                        |

---

## 📁 Project Structure

```
AlumniConnect/
├── frontend/
│   ├── src/
│   │   ├── assets/          # Images
│   │   ├── components/
│   │   │   └── Navbar.jsx   # Shared navbar component
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Alumni.jsx
│   │   │   ├── Jobs.jsx
│   │   │   ├── Mentorship.jsx
│   │   │   ├── Notifications.jsx
│   │   │   └── Contact.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
└── server/
    ├── config/
    │   └── db.js            # MySQL connection
    ├── controllers/
    │   └── authController.js
    ├── middleware/
    │   └── authMiddleware.js # JWT verification
    ├── routes/
    │   └── authRoutes.js
    ├── server.js
    └── package.json
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js (v18+)
- MySQL

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/AlumniConnect.git
cd AlumniConnect
```

---

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server/` folder:

```env
PORT=5000
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=alumniconnect
JWT_SECRET=your_secret_key_here
```

Create the MySQL database and users table:

```sql
CREATE DATABASE alumniconnect;

USE alumniconnect;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fullname VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('Student', 'Alumni') NOT NULL,
  college VARCHAR(150),
  location VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Start the backend server:

```bash
node server.js
```

Server runs at: `http://localhost:5000`

---

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file inside the `frontend/` folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 🔑 API Endpoints

| Method | Endpoint                      | Description              | Auth Required |
|--------|-------------------------------|--------------------------|---------------|
| POST   | `/api/auth/register`          | Register new user        | ❌            |
| POST   | `/api/auth/login`             | Login and get JWT token  | ❌            |
| GET    | `/api/auth/profile/:email`    | Get user profile         | ✅            |
| PUT    | `/api/auth/update-profile`    | Update user profile      | ✅            |

---

## 🚀 Usage

1. Open `http://localhost:5173` in your browser
2. Click **Register** → Create your account as Student or Alumni
3. **Login** with your credentials
4. Explore the **Dashboard**, browse **Jobs**, find **Mentors**, and more!

---

## 🔮 Future Improvements

- [ ] Real-time notifications using Socket.io
- [ ] Admin panel to manage users and posts
- [ ] Alumni can post jobs directly
- [ ] Chat system between students and mentors
- [ ] Email verification on registration
- [ ] Mobile-responsive design improvements

---

## 👩‍💻 Author

Made with ❤️ for connecting students with alumni.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
