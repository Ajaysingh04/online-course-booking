import axios from 'axios';
import { useState } from 'react';
import { _apiurluser } from '../../api_urls';
import { useNavigate } from 'react-router-dom';

function Login(){   
    const [email,setemail]=useState();
    const [password,setpassword]=useState();
    const [output,setoutput]=useState();    

    //for create instance/object of navigate.
    const navigate=useNavigate();

    const loginsumbit=()=>{
        const userDetails={"email":email,"password":password};  

        axios.post(_apiurluser+"login",userDetails).then((result)=>{
            const obj=result.data;  

           //For local storage .....................................
            localStorage.setItem("token",obj.token);
            localStorage.setItem("name",obj.userDetails.name);
            localStorage.setItem("email",obj.userDetails.email);
            localStorage.setItem("_id",obj.userDetails._id);
            localStorage.setItem("role",obj.userDetails.role);
            localStorage.setItem("mobile",obj.userDetails.mobile);
           //.......................................................
           
           //for redirect user according to role ...................
    (obj.userDetails.role=="admin")? navigate("/Admin") : navigate("/Student");
           //.....................................................
            setemail("");
            setpassword("");
            setoutput("Login Success");
            
           
        }).catch((error)=>{
            setoutput("Invalid Email id or Password");
            setemail("");
            setpassword("");
        });    
    };
    return(
        <>
    <div id="tooplate_main_top"></div>        
    <div id="tooplate_main">
    	 <div class="col_w900 col_w900_last">
    		<div class="col_w580 float_l">
                <span style={{color:"red"}}>{output}</span>
           <div class="con_tit_01"><span>Login Form</span></div>
            <form>
            <table border="1" align="center">
              
                <tr>
                    <td>email id</td>
                    <td>
        <input type="email" value={email} onChange={e=>setemail(e.target.value)} />
                    </td>
                </tr>
                <tr>
                    <td>password</td>
                    <td>
    <input type="password" value={password} 
    onChange={e=>setpassword(e.target.value)} />
                    </td>
                </tr>              
              
                <tr>
                    <td colSpan={2} align="center">
    <button type="button" onClick={loginsumbit}>
       login</button>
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
    );
}
export default Login;