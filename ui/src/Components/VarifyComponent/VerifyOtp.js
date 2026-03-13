import { useState } from "react";
import axios from "axios";
import { _apiurluser } from "../../api_urls";

function VerifyOtp(){
const [email,setEmail]=useState("");
const [otp,setOtp]=useState("");
const [password,setPassword]=useState("");
const [msg,setMsg]=useState("");

const resetPassword=()=>{
axios.post(_apiurluser+"verifyotp",
{email:email,otp:otp,password:password})
.then((res)=>{
setMsg(res.data.msg);
})
.catch(()=>{
setMsg("Invalid OTP");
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
<h2>Reset Password</h2>

<p>{msg}</p>

<input placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}/>

<br/><br/>

<input placeholder="OTP"
onChange={(e)=>setOtp(e.target.value)}/>

<br/><br/>

<input type="password"
placeholder="New Password"
onChange={(e)=>setPassword(e.target.value)}/>

<br/><br/>

<button onClick={resetPassword}>
Update Password
</button>

      
                    <div class="cleaner"></div>
           </div>
	        
                
			</div>
        <div class="cleaner"></div>
    </div>

</>
)
}

export default VerifyOtp;