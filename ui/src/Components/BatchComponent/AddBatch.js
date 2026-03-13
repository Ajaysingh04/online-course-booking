import axios from "axios";
import { useState } from "react";
import { _apiurlbatch } from "../../api_urls";
import { Link } from "react-router-dom";
import "./AddBatch.css";

function AddBatch() {
  const [batchtitle, setBatchTitle] = useState("");
  const [startdate, setStartDate] = useState("");
  const [facultyname, setFacultyName] = useState("");
  const [output, setOutput] = useState("");

  const savebatch = () => {
    const batchdetails = {
      batchtitle,
      startdate,
      facultyname,
      batchstatus: 0,
    };

    axios
      .post(_apiurlbatch + "save", batchdetails)
      .then(() => {
        setBatchTitle("");
        setStartDate("");
        setFacultyName("");
        setOutput("Batch Added Successfully ✅");
      })
      .catch(() => {
        setOutput("Something went wrong ❌");
      });
  };

  return (
    <>
      <div className="batch_top_line"></div>

      <div className="batch_main">
        <div className="batch_container">
          <div className="batch_card">

            <div className="batch_header">
              <h2>Batch Entry Form</h2>
              <Link to="/BatchList1" className="batch_link">
                View Batch List
              </Link>
            </div>

            <form className="batch_form">

              <div className="form_group">
                <label>Batch Title</label>
                <input
                  type="text"
                  value={batchtitle}
                  onChange={(e) => setBatchTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form_group">
                <label>Start Date</label>
                <input
                  type="date"
                  value={startdate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>

              <div className="form_group">
                <label>Faculty Name</label>
                <input
                  type="text"
                  value={facultyname}
                  onChange={(e) => setFacultyName(e.target.value)}
                  required
                />
              </div>

              <button
                type="button"
                className="save_btn"
                onClick={savebatch}
              >
                Save Batch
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

export default AddBatch;