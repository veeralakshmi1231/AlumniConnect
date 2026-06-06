import { useEffect, useMemo, useState } from "react";
import "../App.css";
import Navbar from "../components/Navbar";

function Alumni() {
  const [search, setSearch] = useState("");
  const [alumni, setAlumni] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/auth/users")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setAlumni(data);
        }
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const filteredAlumni = useMemo(() => {
    const keyword = search.toLowerCase();
    return alumni.filter((person) =>
      `${person.fullname} ${person.role} ${person.company} ${person.location} ${person.college}`
        .toLowerCase()
        .includes(keyword)
    );
  }, [search, alumni]);

  return (
    <div>
      <Navbar />
      <main className="jobs-container">
        <h1>Alumni Directory</h1>

        <input
          type="text"
          placeholder="Search alumni by name, company, or city"
          className="search-bar"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        {loading ? (
          <p className="empty-state">Loading alumni...</p>
        ) : (
          <div className="jobs-grid">
            {filteredAlumni.map((person) => (
              <div className="job-card" key={person.id || person.email}>
                {person.profile_image ? (
                  <img
                    src={person.profile_image}
                    alt={person.fullname}
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      marginBottom: "8px",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      background: "#dbeafe",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "20px",
                      fontWeight: "600",
                      color: "#1e40af",
                      marginBottom: "8px",
                    }}
                  >
                    {person.fullname
                      ?.split(" ")
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((n) => n[0]?.toUpperCase())
                      .join("") || "?"}
                  </div>
                )}
                <h3>{person.fullname}</h3>
                <p>{person.course || "—"}</p>
                <p>{person.college || "—"}</p>
                {person.location && <p>{person.location}</p>}
                {person.skills && (
                  <p style={{ fontSize: "12px", color: "#6b7280" }}>
                    {person.skills}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {!loading && filteredAlumni.length === 0 && (
          <p className="empty-state">No alumni found. Try a different search.</p>
        )}
      </main>
    </div>
  );
}

export default Alumni;
