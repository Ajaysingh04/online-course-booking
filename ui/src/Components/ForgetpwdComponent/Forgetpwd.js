import { useState } from "react";
import axios from "axios";
import { _apiurluser } from "../../api_urls";
import { useNavigate } from "react-router-dom";

function Forgetpwd(){

const [email,setEmail]=useState("");
const [msg,setMsg]=useState("");
const navigate = useNavigate();

const sendOtp=()=>{
axios.post(_apiurluser+"sendotp",{email:email})
.then((res)=>{
setMsg(res.data.msg);
//call verify opt link
navigate("/verifyotp");
})
.catch(()=>{
setMsg("Email not registered");
});
}

return(
<>
<div id="tooplate_main_top"></div>        
    <div id="tooplate_main">
        <div class="col_w900">
            <div class="col_allw280 fp_service_box">
                
      </div>
      
      
            <div class="cleaner"></div>
		</div>
    
    	 <div class="col_w900 col_w900_last">
    		<div class="col_w580 float_l">


<h2>Forgot Password</h2>

<p>{msg}</p>

<input type="email"
placeholder="Enter Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<br/><br/>

<button onClick={sendOtp}>
Send OTP
</button>
<a href="/verifyotp">verify otp</a>

      
                    <div class="cleaner"></div>
           </div>
	        
                
			</div>
        <div class="cleaner"></div>
    </div>

</>
)
}

export default Forgetpwd;