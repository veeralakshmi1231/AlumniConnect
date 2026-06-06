import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("alumniConnectUser") || "null");

  const handleLogout = () => {
    localStorage.removeItem("alumniConnectUser");
    localStorage.removeItem("alumniConnectToken");
    navigate("/login");
  };

  return (
    <nav className="app-nav">
      <Link className="brand" to="/">AlumniConnect</Link>

      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/jobs">Jobs</Link></li>
        <li><Link to="/mentorship">Mentorship</Link></li>
        <li><Link to="/alumni">Alumni</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/profile">Profile</Link></li>
        <li><Link to="/notifications">Notifications</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      {user ? (
        <button className="nav-button" onClick={handleLogout}>Logout</button>
      ) : (
        <Link className="nav-button" to="/login">Login</Link>
      )}
    </nav>
  );
}

export default Navbar;
