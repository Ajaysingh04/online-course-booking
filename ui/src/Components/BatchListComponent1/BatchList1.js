import axios from "axios";
import { useState, useEffect } from "react";
import { _apiurlbatch } from "../../api_urls";
import { Link, useNavigate } from "react-router-dom";
import "./BatchList1.css";

function BatchList1() {

  const [batchdetail, setBatchDetail] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  useEffect(() => {
    axios
      .get(_apiurlbatch + "fetch")
      .then((result) => {
        setBatchDetail(result.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching batches:", error);
        setLoading(false);
      });
  }, []);

  const handleAdmission = (id) => {

    if (!role) {
      alert("Please login first to take admission");
      navigate("/login");
      return;
    }

    navigate(`/admission?id=${id}`);
  };

  return (
    <div className="CoursePortal_Wrapper">
      <div className="CoursePortal_Container">
        <div className="CoursePortal_Card">

          <div className="CoursePortal_Header">
            <h2 className="CoursePortal_Title">Current Academic Batches</h2>
            <span className="CoursePortal_Badge">
              {batchdetail.length} Live Batches
            </span>
          </div>

          <div className="CoursePortal_TableScroll">
            <table className="CoursePortal_Table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Batch Name</th>
                  <th>Commencement</th>
                  <th>Instructor</th>
                  <th>Enrollment</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="CoursePortal_StatusMsg CoursePortal_Loading">
                      Synchronizing with server...
                    </td>
                  </tr>
                ) : batchdetail.length > 0 ? (
                  batchdetail.map((row) => {

                    const safeId = row?._id ? String(row._id).slice(-5) : "N/A";

                    return (
                      <tr key={row._id} className="CoursePortal_Row">

                        <td>
                          <span className="CoursePortal_IdPill">#{safeId}</span>
                        </td>

                        <td className="CoursePortal_BoldText">
                          {row.batchtitle || "Untitled Batch"}
                        </td>

                        <td className="CoursePortal_DateText">
                          {row.startdate || "TBA"}
                        </td>

                        <td>
                          <div className="CoursePortal_FacultyBox">
                            <span className="CoursePortal_Avatar">
                              {row.facultyname ? row.facultyname.charAt(0).toUpperCase() : "?"}
                            </span>
                            <span className="CoursePortal_FacultyName">
                              {row.facultyname || "Staff"}
                            </span>
                          </div>
                        </td>

                        <td>

                          {role ? (
                            <button
                              onClick={() => handleAdmission(row._id)}
                              className="CoursePortal_ActionBtn"
                            >
                            Enroll Now
                            </button>
                          ) : (
                            <button
                              onClick={() => navigate("/login")}
                              className="CoursePortal_ActionBtn"
                            >
                             Enroll Now
                            </button>
                          )}

                        </td>

                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="5" className="CoursePortal_StatusMsg">
                      No active sessions available at this time.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

        </div>
      </div>
    </div>
  );
}

export default BatchList1;