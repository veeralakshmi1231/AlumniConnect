import { useMemo, useState } from "react";
import "../App.css";
import Navbar from "../components/Navbar";

const jobs = [
  { id: 1, title: "Frontend Developer Intern", company: "TCS", location: "Chennai" },
  { id: 2, title: "AI Engineer Intern", company: "Infosys", location: "Bangalore" },
  { id: 3, title: "Web Developer Intern", company: "Wipro", location: "Hyderabad" },
  { id: 4, title: "Data Analyst Intern", company: "Accenture", location: "Chennai" },
];

function Jobs() {
  const [search, setSearch] = useState("");

  const filteredJobs = useMemo(() => {
    const keyword = search.toLowerCase();
    return jobs.filter((job) =>
      `${job.title} ${job.company} ${job.location}`.toLowerCase().includes(keyword)
    );
  }, [search]);

  const handleApply = (job) => {
    const applications = JSON.parse(localStorage.getItem("applications") || "[]");
    const alreadyApplied = applications.some((item) => item.id === job.id);

    if (!alreadyApplied) {
      localStorage.setItem("applications", JSON.stringify([...applications, job]));
    }

    alert(alreadyApplied ? "You already applied for this job" : `Applied for ${job.title}`);
  };

  return (
    <div>
      <Navbar />
      <main className="jobs-container">
        <h1>Job Opportunities</h1>
        <p className="subtitle">
          Explore internships and career opportunities from top companies.
        </p>

        <input
          type="text"
          placeholder="Search by role, company, or location"
          className="search-bar"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="jobs-grid">
          {filteredJobs.map((job) => (
            <div className="job-card" key={job.id}>
              <h3>{job.title}</h3>
              <p>Company: {job.company}</p>
              <p>Location: {job.location}</p>
              <button onClick={() => handleApply(job)}>Apply</button>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <p className="empty-state">No jobs found. Try a different search.</p>
        )}

        <div className="jobs-info">
          <h2>Why Apply Through AlumniConnect?</h2>

          <div className="info-boxes">
            <div className="info-box">
              <h3>Verified Opportunities</h3>
              <p>Jobs shared directly by alumni.</p>
            </div>

            <div className="info-box">
              <h3>Mentor Support</h3>
              <p>Get guidance before interviews.</p>
            </div>

            <div className="info-box">
              <h3>Career Growth</h3>
              <p>Build your professional network.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Jobs;
