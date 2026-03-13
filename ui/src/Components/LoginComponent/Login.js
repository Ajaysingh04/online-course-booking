
import { useState } from 'react';
import axios from 'axios';
import { _apiurluser } from '../../api_urls';
import { useNavigate } from 'react-router-dom';

function Login(){   

    const [email,setEmail]=useState();
    const [password,setPassword]=useState();
    const [output,setOutput]=useState();
    const navigate=useNavigate();

    const handleSubmit=()=>{
        const userdetail={"email":email,"password":password};
        axios.post(_apiurluser+"login",userdetail).then((result)=>{    
        const obj=result.data

        localStorage.setItem("token",obj.token);
        localStorage.setItem("_id",obj.userDetails._id);
        localStorage.setItem("name",obj.userDetails.name);
        localStorage.setItem("email",obj.userDetails.email);
        localStorage.setItem("mobile",obj.userDetails.mobile);
        localStorage.setItem("address",obj.userDetails.address);
        localStorage.setItem("role",obj.userDetails.role);  
        setEmail("");
        setPassword("");    
        setOutput("Login Success");
        obj.userDetails.role === "admin" ? navigate("/admin") : navigate("/student");
    
       // (obj.userDetails.role=="admin")?navigate("/Admin"):navigate("/Student");
        

}).catch((error)=>{
 console.log("Invalid Emailid or Password");
 setOutput("Invalid Emailid or Password");
}); 

};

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
    <div class="con_tit_01"><span>Login Form</span></div>
    <form>
        <font color="red">{ output }</font>
    <table border="1" align="center">
    <tr>
        <td><label>Email id</label></td>
        <td>
            <input type="email" value={email}
       onChange={e=>setEmail(e.target.value)}   />
        </td>
    </tr>
    <tr>
        <td><label>Password</label></td>
        <td>
            <input type="password" value={password}
            onChange={e=>setPassword(e.target.value)} />
        </td>
    </tr>
    <tr>
        <td colSpan={2} align="center">
        <button type="button" onClick={ handleSubmit }>
            Sign In</button>
        <a href="/forgetpwd">Forget Password</a>    
        </td>
</tr>
    </table>
    </form>


      
                    <div class="cleaner"></div>
           </div>
	        
                
			</div>
        <div class="cleaner"></div>
    </div>
</>
)
}
export default Login;
