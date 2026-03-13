import axios from 'axios';
import { useState } from 'react';
import { _apiurluser } from '../../api_urls';
import "./NewUser.css";

function NewUser(){

    const [name,setname]=useState("");
    const [email,setemail]=useState("");
    const [password,setpassword]=useState("");
    const [mobile,setmobile]=useState("");
    const [address,setaddress]=useState("");
    const [output,setoutput]=useState("");

    const saverecord=(e)=>{
        e.preventDefault();

        const userdetail={
            name,email,password,mobile,address
        };
        
        axios.post(_apiurluser+"save",userdetail)
        .then(()=>{
            setname("");
            setemail("");
            setpassword("");
            setmobile("");
            setaddress("");
            setoutput("Profile Created Successfully 🎉");
        })
        .catch(()=>{
            setoutput("Something went wrong. Try Again ❌");
        });
    };

    return(
        <section className="register_section">

            <div className="register_card">

                <h2>Create Your Account</h2>

                {output && (
                    <p className="form_message">{output}</p>
                )}

                <form onSubmit={saverecord}>

                  

                    <div className="input_group">
                        <label>Full Name</label>
                        <input 
                            type="text"
                            value={name}
                            onChange={e=>setname(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input_group">
                        <label>Email Address</label>
                        <input 
                            type="email"
                            value={email}
                            onChange={e=>setemail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input_group">
                        <label>Password</label>
                        <input 
                            type="password"
                            value={password}
                            onChange={e=>setpassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input_group">
                        <label>Mobile Number</label>
                        <input 
                            type="text"
                            value={mobile}
                            onChange={e=>setmobile(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input_group">
                        <label>Address</label>
                        <input 
                            type="text"
                            value={address}
                            onChange={e=>setaddress(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="register_btn">
                        Create Profile
                    </button>

                </form>

            </div>

        </section>
    );
}

export default NewUser;