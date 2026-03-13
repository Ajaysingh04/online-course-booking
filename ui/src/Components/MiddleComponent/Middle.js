import React from "react";
import "./Middle.css";

function Middle() {
  return (
    <section className="hero_section">

      <div className="hero_left">
        <h1>Online Course Management System</h1>
        <p>
          Learn modern technologies like MERN Stack, Data Science,
          AI/ML, Cyber Security and more with structured courses,
          live batches and professional mentors.
        </p>

        <div className="hero_buttons">
          <a href="/courselist" className="btn_primary">Explore Courses</a>
          <a href="/newuser" className="btn_secondary">Join Now</a>
        </div>
      </div>

      <div className="hero_right">
        <img 
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
          alt="Online Learning"
        />
      </div>

    </section>
  );
}

export default Middle;