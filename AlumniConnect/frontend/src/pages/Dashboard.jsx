import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("alumniConnectUser") || "null");
  const applications = JSON.parse(localStorage.getItem("applications") || "[]");
  const mentorRequests = JSON.parse(localStorage.getItem("mentorRequests") || "[]");
  const notifications = JSON.parse(localStorage.getItem("notifications") || "[]");

  const activities = [
    ...applications.map((job) => `Applied for ${job.title}`),
    ...mentorRequests.map((mentor) => `Requested mentorship from ${mentor.name}`),
    ...notifications,
  ].slice(0, 5);

  return (
    <div>
      <Navbar />
      <main className="dashboard-container">
        <h1>Welcome {user?.fullname || "Student"}</h1>
        <p>Track your progress and opportunities.</p>

        <div className="stats-container">
          <div className="stat-card">
            <h2>{applications.length}</h2>
            <p>Applied Jobs</p>
          </div>

          <div className="stat-card">
            <h2>{mentorRequests.length}</h2>
            <p>Mentor Requests</p>
          </div>

          <div className="stat-card">
            <h2>{notifications.length}</h2>
            <p>Notifications</p>
          </div>
        </div>

        <div className="activity-card">
          <h2>Recent Activities</h2>

          {activities.length > 0 ? (
            <ul>
              {activities.map((activity, index) => (
                <li key={`${activity}-${index}`}>{activity}</li>
              ))}
            </ul>
          ) : (
            <p>Apply for jobs or request mentors to see activity here.</p>
          )}
        </div>

        <button onClick={() => navigate("/profile")}>My Profile</button>
      </main>
    </div>
  );
}

export default Dashboard;
