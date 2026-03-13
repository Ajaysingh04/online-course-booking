import axios from "axios";
import { useState } from "react";
import { _apiurlcourse } from "../../api_urls";
import { Link } from "react-router-dom";
import "./Course.css";

function Course() {
  const [coursename, setCourseName] = useState("");
  const [duration, setDuration] = useState("");
  const [fees, setFees] = useState("");
  const [coursemodule, setModule] = useState("");
  const [output, setOutput] = useState("");

  const saverecord = () => {
    const coursedetail = {
      coursename,
      duration,
      fees,
      coursemodule,
    };

    axios
      .post(_apiurlcourse + "save", coursedetail)
      .then(() => {
        setCourseName("");
        setDuration("");
        setFees("");
        setModule("");
        setOutput("Course Added Successfully ✅");
      })
      .catch(() => {
        setOutput("Something went wrong ❌");
      });
  };

  return (
    <>
      <div className="course_top_line"></div>

      <div className="course_main">
        <div className="course_container">
          <div className="course_card">

            <div className="course_header">
              <h2>Course Entry Form</h2>
              <Link to="/courselist" className="course_link">
                View Course List
              </Link>
            </div>

            <form className="course_form">

              <div className="form_group">
                <label>Course Name</label>
                <input
                  type="text"
                  value={coursename}
                  onChange={(e) => setCourseName(e.target.value)}
                />
              </div>

              <div className="form_group">
                <label>Duration</label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                />
              </div>

              <div className="form_group">
                <label>Fees</label>
                <input
                  type="text"
                  value={fees}
                  onChange={(e) => setFees(e.target.value)}
                />
              </div>

              <div className="form_group">
                <label>Course Module</label>
                <input
                  type="text"
                  value={coursemodule}
                  onChange={(e) => setModule(e.target.value)}
                />
              </div>

              <button
                type="button"
                className="course_btn"
                onClick={saverecord}
              >
                Add Course
              </button>

              {output && (
                <p
                  className={
                    output.includes("Successfully")
                      ? "success_msg"
                      : "error_msg"
                  }
                >
                  {output}
                </p>
              )}

            </form>

          </div>
        </div>
      </div>
    </>
  );
}

export default Course;