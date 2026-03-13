import { useState, useEffect } from 'react';
import axios from 'axios';
import { _apiurluser } from '../../api_urls';
import { Link, useNavigate } from 'react-router-dom';
import './StudentList.css';

function StudentList() {
    const navigate = useNavigate();
    const [userDetail, setUserDetail] = useState([]);

    useEffect(() => {
        axios.get(_apiurluser + "fetch?role=student").then((result) => {
            setUserDetail(result.data);
        }).catch((error) => {
            console.log(error);
        });
    }, []); // Added dependency array to fix infinite loop

    const changeStatus = (_id, status) => {
        if (status == "active") {
            let updateDetails = { "condition_obj": { "_id": _id }, "content_obj": { "status": 1 } };
            axios.patch(_apiurluser + "update", updateDetails).then(() => { navigate(0); });
        }
        else if (status == "inactive") {
            let updateDetails = { "condition_obj": { "_id": _id }, "content_obj": { "status": 0 } };
            axios.patch(_apiurluser + "update", updateDetails).then(() => { navigate(0); });
        }
        else {
            let deleteDetails = { "data": { "_id": _id } };
            axios.delete(_apiurluser + "delete", deleteDetails).then(() => { navigate(0); });
        }
    };

    return (
        <div className="StudentPortal_Wrapper">
            <div className="StudentPortal_Container">
                <div className="StudentPortal_Card">
                    <div className="StudentPortal_Header">
                        <h2 className="StudentPortal_Title">Registered Students</h2>
                        <span className="StudentPortal_Badge">{userDetail.length} Total</span>
                    </div>

                    <div className="StudentPortal_TableScroll">
                        <table className="StudentPortal_Table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Contact Details</th>
                                    <th>Address</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th className="text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {userDetail.map((row) => (
                                    <tr key={row._id} className="StudentPortal_Row">
                                        <td className="StudentPortal_BoldText">{row.name}</td>
                                        <td>
                                            <div className="StudentPortal_ContactInfo">
                                                <span>{row.mobile}</span>
                                                <small>{row.email}</small>
                                            </div>
                                        </td>
                                        <td className="StudentPortal_AddressText">{row.address}</td>
                                        <td><span className="StudentPortal_RolePill">{row.role}</span></td>
                                        <td>
                                            {row.status == 1 ? (
                                                <span className="status_label active">Active</span>
                                            ) : (
                                                <span className="status_label inactive">Inactive</span>
                                            )}
                                        </td>
                                        <td className="StudentPortal_Actions">
                                            <button 
                                                className="btn_action status"
                                                onClick={() => changeStatus(row._id, row.status == 1 ? 'inactive' : 'active')}
                                            >
                                                Change Status
                                            </button>
                                            <button 
                                                className="btn_action delete"
                                                onClick={() => changeStatus(row._id, 'delete')}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default StudentList;