import React from "react";
import "./Main.css";

function Main() {
  return (
    <section className="main_section">

      {/* ===== Top Courses Section ===== */}
      <div className="services_container">

        <div className="service_card">
          <img 
            src="https://images.unsplash.com/photo-1518770660439-4636190af475"
            alt="Core Java"
          />
          <h3>Core Java</h3>
          <p>
            Master Java fundamentals, OOP concepts, exception handling,
            file handling and real-world programming.
          </p>
        </div>

        <div className="service_card">
          <img 
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            alt="Web Designing"
          />
          <h3>Web Designing</h3>
          <p>
            Learn HTML, CSS, JavaScript, Bootstrap and build
            responsive professional websites.
          </p>
        </div>

        <div className="service_card">
          <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
            alt="Data Science"
          />
          <h3>Data Science</h3>
          <p>
            Explore Python, NumPy, Pandas, AI, ML and
            real-world data analytics projects.
          </p>
        </div>

      </div>

      {/* ===== About + Batches Section ===== */}
      <div className="info_section">

        <div className="about_box">
          <h2>Welcome to <span>Online Course Management</span></h2>
          <img 
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
            alt="Institute"
          />
          <p>
            We provide structured learning programs designed to build
            real-world skills. From beginner to advanced level, our
            institute focuses on practical knowledge and career growth.
          </p>
          <p>
            Our expert mentors, hands-on labs and placement support
            ensure that students are industry-ready.
          </p>
        </div>

        <div className="batch_box">
          <h2>Upcoming Batches</h2>

          <div className="batch_card">
            <span>20 Dec 2025</span>
            <h4>Core Java</h4>
            <p>Java basics, OOP, loops & exception handling.</p>
          </div>

          <div className="batch_card">
            <span>24 Dec 2025</span>
            <h4>Web Designing</h4>
            <p>HTML, CSS, JavaScript & Bootstrap.</p>
          </div>

          <div className="batch_card">
            <span>26 Dec 2025</span>
            <h4>MERN Stack</h4>
            <p>MongoDB, Express, React & Node.js.</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Main;