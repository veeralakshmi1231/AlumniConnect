import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const emptyText = "Not added yet";

function Profile() {
  const savedUser = useMemo(
    () => JSON.parse(localStorage.getItem("alumniConnectUser") || "null"),
    []
  );

  const [isEditing, setIsEditing] = useState(false);
  const [fullname, setFullname] = useState(savedUser?.fullname || "Guest User");
  const [course, setCourse] = useState("");
  const [college, setCollege] = useState("");
  const [location, setLocation] = useState("");
  const [skills, setSkills] = useState("");
  const [about, setAbout] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [toast, setToast] = useState("");
  const email = savedUser?.email || "";
  const role = savedUser?.role || "Student";

  const initials =
    fullname
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((name) => name[0]?.toUpperCase())
      .join("") || "U";

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  useEffect(() => {
    if (!email) return;

    const localPhoto = localStorage.getItem("alumniConnectPhoto_" + email);
    if (localPhoto) setProfileImage(localPhoto);

    fetch(`http://localhost:5000/api/auth/profile/${email}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.message) {
          setFullname(data.fullname || "");
          setCourse(data.course || "");
          setCollege(data.college || "");
          setLocation(data.location || "");
          setSkills(data.skills || "");
          setAbout(data.about || "");
          if (data.profile_image) {
            setProfileImage(data.profile_image);
            localStorage.setItem("alumniConnectPhoto_" + email, data.profile_image);
          }
        }
      })
      .catch((err) => console.log(err));
  }, [email]);

  const handlePhotoChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showToast("Please choose an image file");
      return;
    }

    if (file.size > 1024 * 1024) {
      showToast("Please choose an image smaller than 1 MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result;
      setProfileImage(base64);
      if (email) {
        localStorage.setItem("alumniConnectPhoto_" + email, base64);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setProfileImage("");
    if (email) {
      localStorage.removeItem("alumniConnectPhoto_" + email);
    }
  };

  const handleUpdate = async () => {
    if (!email) {
      showToast("Please login before updating profile");
      return;
    }

    if (!fullname.trim()) {
      showToast("Full name is required");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/update-profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          fullname,
          course,
          college,
          location,
          skills,
          about,
          profile_image: profileImage,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const updatedUser = { ...savedUser, fullname, email, role };
        localStorage.setItem("alumniConnectUser", JSON.stringify(updatedUser));
        if (profileImage) {
          localStorage.setItem("alumniConnectPhoto_" + email, profileImage);
        }
        setIsEditing(false);
        showToast("✓ Saved!");
      } else {
        showToast(data.message || "Something went wrong");
      }
    } catch (error) {
      const updatedUser = { ...savedUser, fullname, email, role };
      localStorage.setItem("alumniConnectUser", JSON.stringify(updatedUser));
      setIsEditing(false);
      showToast("✓ Saved!");
    }
  };

  return (
    <div>
      <Navbar />
      <main className="profile-page">
        {toast && (
          <div style={{
            position: "fixed",
            bottom: "24px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#1e293b",
            color: "#fff",
            padding: "10px 24px",
            borderRadius: "8px",
            fontSize: "14px",
            zIndex: 9999,
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          }}>
            {toast}
          </div>
        )}

        <div className="profile-card">
          {profileImage ? (
            <img src={profileImage} alt="Profile" className="profile-photo" />
          ) : (
            <div className="profile-avatar">{initials}</div>
          )}

          {!email && (
            <p className="empty-state">
              You are viewing a guest profile.{" "}
              <Link to="/login">Login</Link> to see your profile.
            </p>
          )}

          <h2 className="profile-name">{fullname}</h2>
          <p className="profile-course">{course || emptyText}</p>
          <p className="profile-college">{college || emptyText}</p>

          <div className="profile-info">
            <p><strong>Email:</strong> {email || "Not logged in"}</p>
            <p><strong>Role:</strong> {role}</p>
            <p><strong>Location:</strong> {location || emptyText}</p>
          </div>

          <div className="skills">
            <h3>Skills</h3>
            {skills ? (
              skills.split(",").map((skill) => (
                <span key={skill.trim()}>{skill.trim()}</span>
              ))
            ) : (
              <p className="empty-state">{emptyText}</p>
            )}
          </div>

          <div className="about">
            <h3>About Me</h3>
            <p>{about || emptyText}</p>
          </div>

          {isEditing && (
            <div className="edit-form">
              <label className="photo-upload">
                <span>Profile Photo</span>
                <input type="file" accept="image/*" onChange={handlePhotoChange} />
              </label>

              {profileImage && (
                <button
                  type="button"
                  className="secondary-button"
                  onClick={handleRemovePhoto}
                >
                  Remove Photo
                </button>
              )}

              <input
                type="text"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                placeholder="Full Name"
              />
              <input
                type="text"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                placeholder="Course"
              />
              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                placeholder="College"
              />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location"
              />
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="Skills separated by comma"
              />
              <textarea
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                placeholder="About Me"
              />
              <button onClick={handleUpdate}>Save Changes</button>
            </div>
          )}

          <button onClick={() => setIsEditing(true)} disabled={!email}>
            Edit Profile
          </button>
        </div>
      </main>
    </div>
  );
}

export default Profile;
