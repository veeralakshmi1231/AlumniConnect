import "../App.css";
import heroImg from "../assets/hero.png";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <div>
      <Navbar />

      <div className="hero-section">
        <div className="hero-left">
          <h1>AlumniConnect</h1>
          <h2>Connect, Learn and Grow Together</h2>

          <p>Build meaningful connections with alumni mentors.</p>
          <p>Explore internships and job opportunities from alumni.</p>

          <Link to="/login">
            <button>Login</button>
          </Link>

          <Link to="/register">
            <button>Register</button>
          </Link>
        </div>

        <div className="hero-right">
          <img src={heroImg} alt="Alumni network illustration" />
        </div>
      </div>

      <section className="features">
        <h2>Our Features</h2>

        <div className="features-container">
          <div className="card">
            <h3>Mentorship</h3>
            <p>Connect with experienced alumni mentors.</p>
          </div>

          <div className="card">
            <h3>Job Opportunities</h3>
            <p>Find internships and job openings.</p>
          </div>

          <div className="card">
            <h3>Networking</h3>
            <p>Build professional connections.</p>
          </div>
        </div>
      </section>

      <footer>
        <p>Copyright 2026 AlumniConnect. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
