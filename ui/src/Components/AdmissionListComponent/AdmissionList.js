import axios from 'axios';
import { useState, useEffect } from 'react';
import { _apiurladmission } from '../../api_urls';
import "./AdmissionList.css";

function AdmissionList() {
    const [admissiondetail, setAdmissiondetail] = useState([]);

    useEffect(() => {
        axios.get(_apiurladmission + "fetch")
            .then((result) => {
                setAdmissiondetail(result.data);
            })
            .catch((error) => {
                console.error("Error fetching admission data:", error);
            });
    }, []);

    // Total Amount Calculate
    const totalAmount = admissiondetail.reduce((total, item) => {
        return total + Number(item.amount || 0);
    }, 0);

    return (
        <div className="adm-page-wrapper">
            <div className="adm-container">
                <div className="adm-header">
                    <h2 className="adm-title">Batch Booking List</h2>

                    <div className="adm-stats">
                        Total Bookings: <strong>{admissiondetail.length}</strong>
                        <br/>
                        Total Amount: <strong>₹{totalAmount}</strong>
                    </div>
                </div>

                <div className="adm-table-container">
                    <table className="adm-table">
                        <thead>
                            <tr>
                                <th>Booking No.</th>
                                <th>Batch Info</th>
                                <th>Email ID</th>
                                <th>Amount</th>
                                <th>Transaction Details</th>
                                <th>Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {admissiondetail.map((row) => (
                                <tr key={row._id}>
                                    <td className="font-mono text-sm">
                                        {row._id ? String(row._id).slice(-6) : "N/A"}
                                    </td>

                                    <td>
                                        <div className="batch-info">
                                            <span className="batch-title">{row.batchtitle}</span>
                                            <span className="batch-id">ID: {row.batchid}</span>
                                        </div>
                                    </td>

                                    <td>{row.email}</td>

                                    <td className="amount-cell">₹{row.amount}</td>

                                    <td>
                                        <div className="payment-id">
                                            <small>ID:</small> {row.paymentid}
                                        </div>
                                    </td>

                                    <td>{row.admissiondate}</td>

                                    <td>
                                        <span className={`status-pill ${row.paymentstatus?.toLowerCase()}`}>
                                            {row.paymentstatus || 'Success'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default AdmissionList;