import { useState } from "react";
import "../App.css";
import Navbar from "../components/Navbar";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields");
      return;
    }

    const messages = JSON.parse(localStorage.getItem("contactMessages") || "[]");
    localStorage.setItem("contactMessages", JSON.stringify([{ ...form, date: new Date().toISOString() }, ...messages]));
    setForm({ name: "", email: "", message: "" });
    alert("Message saved successfully");
  };

  return (
    <div>
      <Navbar />
      <main className="profile-page">
        <div className="profile-card contact-card">
          <h2>Contact Us</h2>

          <p>Email: support@alumniconnect.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Location: Madurai, Tamil Nadu</p>

          <div className="edit-form">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
            />
            <button onClick={handleSubmit}>Send Message</button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Contact;
