import React from "react";
import "./Admin.css";

function Admin() {
  return (
    <>
      <div className="admin_main_top"></div>

      <div className="admin_main">
        <div className="admin_container">
          <div className="admin_card">
            <h1>Welcome Admin 👋</h1>
            <p>Manage your courses, students, batches and system settings from here.</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Admin;