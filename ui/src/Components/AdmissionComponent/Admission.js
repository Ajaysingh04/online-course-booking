import axios from 'axios';
import { _apiurlbatch } from '../../api_urls';
import { useSearchParams } from 'react-router-dom';
import { _apiurladmission } from '../../api_urls';
import { _apiUrluser } from '../../api_urls';
import { useState, useEffect, use } from 'react';
import { useNavigate } from 'react-router-dom';
import "./Admission.css";


//useEffect is a hook to fetch record from API.its a hook of 
// function component
function Admission() {
    //For declare search parameter

    const [searchParams] = useSearchParams();

    //For fetch query string data

    const id = searchParams.get('id');

    const [output, setOutput] = useState(null);
    const [batchtitle, setbatchtitle] = useState();
    const [message, setMessage] = useState();
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            axios.get(_apiurlbatch + "fetchrecord", {
                params: { id }
            })

                .then((result) => {
                    setOutput(result.data);

                })

                .catch(() => {
                    setOutput(null);
                });
        }
    }, [id]);
    //For save record

    const saverecord = async () => {
        const email = localStorage.getItem("email");
        console.log(email);
        
        try {

            // 1️⃣ Check Razorpay loaded
            if (!window.Razorpay) {
                alert("Razorpay SDK not loaded. Check index.html script.");
                return;
            }

            // 2️⃣ Create order from backend
            const orderResponse = await axios.post(
                "http://localhost:3001/payment/create-order",
                { amount: 500 }
            );

            const order = orderResponse.data;

            // 3️⃣ Razorpay options
            const options = {
                key: "rzp_test_SJ981P0F7ORVYW",
                amount: order.amount,
                currency: "INR",
                name: "Batch Booking",
                description: "Batch Admission Payment",
                order_id: order.id,

                handler: async function (response) {

                    try {
                        const admissiondetail = {
                            batchid: output?._id,
                            batchtitle: output?.batchtitle,
                            email: email,
                            amount: 500,
                            paymentid: response.razorpay_payment_id,
                            paymentstatus: "SUCCESS",
                        };

                        await axios.post(_apiurladmission + "save", admissiondetail);

                        alert("✅ Payment Successful & Batch Booking Confirmed");

                    } catch (err) {
                        console.error("Admission Save Error:", err);
                        alert("Payment done but admission save failed");
                    }
                },

                prefill: {
                    email: email,
                },

                theme: {
                    color: "#3399cc",
                }
            };

            // 4️⃣ Open Razorpay popup
            const rzp1 = new window.Razorpay(options);
            rzp1.open();

        } catch (error) {
            console.error("Payment Error:", error);
            alert("❌ Payment failed. Try Again.");
        }
    };

    //...................................................................................................




    return (
    <div id="tooplate_main">
        <div className="admission_container">
            <div className="con_tit_01">
                <span>Admission Form</span>
                <p style={{color: '#636e72', fontSize: '14px'}}>Complete your booking for the selected batch</p>
            </div>

            {output ? (
                <div className="admission_form">
                    <div className="form_group">
                        <label>Batch ID</label>
                        <input type="text" value={output._id} readOnly />
                    </div>

                    <div className="form_group">
                        <label>Batch Title</label>
                        <input 
                            type="text" 
                            value={output.batchtitle} 
                            onChange={e => setbatchtitle(e.target.value)} 
                        />
                    </div>

                    <div className="form_group">
                        <label>Start Date</label>
                        <input type="text" value={output.startdate} readOnly />
                    </div>

                    <div className="form_group">
                        <label>Faculty Name</label>
                        <input type="text" value={output.facultyname} readOnly />
                    </div>

                    <div className="payment_info">
                        <p>Total Payable Amount: <strong>₹500.00</strong></p>
                    </div>

                    <button className="book_btn" type="button" onClick={saverecord}>
                        Pay & Book Now
                    </button>
                </div>
            ) : (
                <div className="status_msg">Loading batch details...</div>
            )}

            {message && <div className="status_msg">{message}</div>}
        </div>
    </div>
);
}

export default Admission;   