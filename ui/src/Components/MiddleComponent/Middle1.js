import React from "react";
import "./Middle1.css";

function Middle() {
  return (
    <section className="courses_section">

      <div className="courses_header">
        <h2>Our Latest Courses</h2>
        <p>DSA, Data Science (AI/ML), Django, Cyber Security, Networking and more.</p>
      </div>

      <div className="courses_container">

        <div className="course_card">
          <img 
            src="https://images.unsplash.com/photo-1518770660439-4636190af475"
            alt="Data Structures"
          />
          <h3>Data Structures & Algorithms</h3>
        </div>

        <div className="course_card">
          <img 
            src="https://images.unsplash.com/photo-1555949963-aa79dcee981c"
            alt="Data Science"
          />
          <h3>Data Science & AI/ML</h3>
        </div>

        <div className="course_card">
          <img 
            src="https://images.unsplash.com/photo-1587620962725-abab7fe55159"
            alt="Cyber Security"
          />
          <h3>Cyber Security</h3>
        </div>

      </div>

    </section>
  );
}

export default Middle;