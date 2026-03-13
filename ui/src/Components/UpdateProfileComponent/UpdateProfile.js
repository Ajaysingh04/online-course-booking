import { useState, useEffect } from 'react';
import axios from 'axios';
import { _apiurluser } from '../../api_urls';
import { useNavigate } from "react-router-dom";
import './UpdateProfile.css'; // CSS Import karein

function UpdateProfile() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [address, setAddress] = useState("");
    const [output, setOutput] = useState("");
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        const userEmail = localStorage.getItem("email");
        axios.get(_apiurluser + "fetch")
            .then((result) => {
                const user = result.data.find((u) => u.email === userEmail);
                if (user) {
                    setName(user.name);
                    setEmail(user.email);
                    setMobile(user.mobile);
                    setAddress(user.address);
                }
            })
            .catch((error) => console.log(error));
    }, []);

    const updaterecord = async () => {
        const condition_obj = { email: email };
        const content_obj = { name, mobile, address };

        try {
            await axios.patch(_apiurluser + "update", { condition_obj, content_obj });
            setOutput("Profile Updated Successfully ✨");
            setIsError(false);
        } catch (error) {
            setOutput("Update Failed. Try Again ❌");
            setIsError(true);
        }
    };

    return (
        <div className="update-profile-container">
            <div className="form-card">
                <div className="form-header">
                    <h2>Update Profile</h2>
                    <p>Manage your account settings</p>
                </div>

                {output && (
                    <span className={`output-msg ${isError ? 'error-msg' : 'success-msg'}`}>
                        {output}
                    </span>
                )}

                <form className="profile-form">
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" />
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" value={email} readOnly />
                    </div>

                    <div className="form-group">
                        <label>Mobile Number</label>
                        <input type="text" value={mobile} onChange={e => setMobile(e.target.value)} placeholder="Enter mobile number" />
                    </div>

                    <div className="form-group">
                        <label>Address</label>
                        <input type="text" value={address} onChange={e => setAddress(e.target.value)} placeholder="Enter address" />
                    </div>

                    <button type="button" className="update-btn" onClick={updaterecord}>
                        Update Profile
                    </button>
                </form>
            </div>
        </div>
    );
}

export default UpdateProfile;