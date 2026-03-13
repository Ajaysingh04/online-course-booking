import axios from "axios";
import { useState, useEffect } from "react";
import { _apiurlcourse } from "../../api_urls";
import "./CourseList.css";

function CourseList() {
  const [coursedetail, setCourseDetail] = useState([]);

  useEffect(() => {
    axios
      .get(_apiurlcourse + "fetch")
      .then((result) => {
        setCourseDetail(result.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []); // ✅ important

  return (
    <>
      <div className="courselist_top_line"></div>

      <div className="courselist_main">
        <div className="courselist_container">
          <div className="courselist_card">

            <h2>Course List</h2>

            <div className="table_wrapper">
              <table className="course_table">
                <thead>
                  <tr>
                    <th>Course ID</th>
                    <th>Course Name</th>
                    <th>Duration</th>
                    <th>Fees</th>
                    <th>Course Module</th>
                  </tr>
                </thead>

                <tbody>
                  {coursedetail.length > 0 ? (
                    coursedetail.map((row) => (
                      <tr key={row._id}>
                        <td>{row._id}</td>
                        <td>{row.coursename}</td>
                        <td>{row.duration}</td>
                        <td>{row.fees}</td>
                        <td>{row.coursemodule}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="no_data">
                        No Courses Available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default CourseList;