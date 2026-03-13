import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Student.css";

function Student() {

  const [name, setName] = useState("");

  useEffect(() => {
    setName(localStorage.getItem("name"));
  }, []);

  return (
    <section className="student_dashboard">

      <div className="welcome_card">
        <h1>Welcome, {name ? name : "Student"} 👋</h1>
        <p>
          We're glad to have you back. Explore your enrolled batches,
          browse courses, and continue your learning journey.
        </p>
      </div>

      <div className="dashboard_cards">

        <div className="dash_card">
          <h3>📚 My Courses</h3>
          <p>View and manage your enrolled courses.</p>
          <Link to="/courselist" className="dash_btn">View Courses</Link>
        </div>

        <div className="dash_card">
          <h3>🗓 My Batches</h3>
          <p>Check your upcoming and ongoing batches.</p>
          <Link to="/batchlist1" className="dash_btn">View Batches</Link>
        </div>

        <div className="dash_card">
          <h3>👤 My Profile</h3>
          <p>Manage your personal details and settings.</p>
          <Link to="/updateprofile" className="dash_btn">View Profile</Link>
        </div>

      </div>

    </section>
  );
}

export default Student;