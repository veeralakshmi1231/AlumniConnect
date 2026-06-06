import { useMemo, useState } from "react";
import "../App.css";
import mentor1 from "../assets/mentor1.avif";
import mentor2 from "../assets/mentor2.webp";
import mentor3 from "../assets/mentor3.jpg";
import mentor4 from "../assets/mentor4.jpg";
import Navbar from "../components/Navbar";

const mentors = [
  { id: 1, name: "Priya Sharma", role: "Software Engineer", company: "Google", image: mentor1 },
  { id: 2, name: "Arun Kumar", role: "Data Scientist", company: "Infosys", image: mentor2 },
  { id: 3, name: "Sneha Raj", role: "Frontend Developer", company: "TCS", image: mentor3 },
  { id: 4, name: "Rahul Verma", role: "AI Engineer", company: "Wipro", image: mentor4 },
];

function Mentorship() {
  const [search, setSearch] = useState("");

  const filteredMentors = useMemo(() => {
    const keyword = search.toLowerCase();
    return mentors.filter((mentor) =>
      `${mentor.name} ${mentor.role} ${mentor.company}`.toLowerCase().includes(keyword)
    );
  }, [search]);

  const handleRequest = (mentor) => {
    const requests = JSON.parse(localStorage.getItem("mentorRequests") || "[]");
    const alreadyRequested = requests.some((item) => item.id === mentor.id);

    if (!alreadyRequested) {
      localStorage.setItem("mentorRequests", JSON.stringify([...requests, mentor]));
      const notifications = JSON.parse(localStorage.getItem("notifications") || "[]");
      localStorage.setItem(
        "notifications",
        JSON.stringify([`${mentor.name} mentor request sent successfully.`, ...notifications])
      );
    }

    alert(alreadyRequested ? "Mentor request already sent" : `Mentor request sent to ${mentor.name}`);
  };

  return (
    <div>
      <Navbar />
      <main className="jobs-container">
        <h1>Find Your Mentor</h1>
        <input
          type="text"
          placeholder="Search mentors by name, role, or company"
          className="search-bar"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="jobs-grid">
          {filteredMentors.map((mentor) => (
            <div className="job-card" key={mentor.id}>
              <img src={mentor.image} alt={mentor.name} className="mentor-img" />
              <h3>{mentor.name}</h3>
              <p>{mentor.role}</p>
              <p>{mentor.company}</p>
              <button onClick={() => handleRequest(mentor)}>Request Mentor</button>
            </div>
          ))}
        </div>

        {filteredMentors.length === 0 && (
          <p className="empty-state">No mentors found. Try a different search.</p>
        )}
      </main>
    </div>
  );
}

export default Mentorship;
