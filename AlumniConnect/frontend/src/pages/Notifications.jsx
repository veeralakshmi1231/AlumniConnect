import "../App.css";
import Navbar from "../components/Navbar";

const defaultNotifications = [
  "New AI Engineer Internship posted.",
  "Interview preparation tips are available in Mentorship.",
  "Complete your profile to improve alumni matches.",
];

function Notifications() {
  const savedNotifications = JSON.parse(localStorage.getItem("notifications") || "[]");
  const notifications = [...savedNotifications, ...defaultNotifications];

  return (
    <div>
      <Navbar />
      <main className="dashboard-container">
        <div className="activity-card">
          <h2>Notifications</h2>

          <ul>
            {notifications.map((notification, index) => (
              <li key={`${notification}-${index}`}>{notification}</li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

export default Notifications;
