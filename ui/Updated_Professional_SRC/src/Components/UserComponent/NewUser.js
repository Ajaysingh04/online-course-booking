import axios from 'axios';
import { useState } from 'react';
import { _apiurluser } from '../../api_urls';

function NewUser(){
    const [name,setname]=useState();
    const [email,setemail]=useState();
    const [password,setpassword]=useState();
    const [mobile,setmobile]=useState();
    const [address,setaddress]=useState();
    const [output,setoutput]=useState();

    const saverecord=()=>{
        const userdetail={"name":name,"email":email,"password":password,
            "mobile":mobile,"address":address};
        
        axios.post(_apiurluser+"save",userdetail).then((result)=>{
            setname("");
            setemail("");
            setpassword("");
            setmobile("");
            setaddress("");
            setoutput("Profile Created");
        }).catch((error)=>{
            setoutput("Try Again");
        });    
    };
    return(
        <>
    <div id="tooplate_main_top"></div>        
    <div id="tooplate_main">
    	 <div class="col_w900 col_w900_last">
    		<div class="col_w580 float_l">
                <span style={{color:"red"}}>{output}</span>
           <div class="con_tit_01"><span>Registration Form</span></div>
            <form>
            <table border="1" align="center">
                <tr>
                    <td>full name</td>
                    <td>
        <input type="text" value={name}
        onChange={e=>setname(e.target.value)}  />
                    </td>
                </tr>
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
                    <td>mobile no.</td>
                    <td>
    <input type="text" value={mobile} onChange={e=>setmobile(e.target.value)} />
                    </td>
                </tr>
                <tr>
                    <td>address</td>
                    <td>
    <input type="text" value={address} onChange={e=>setaddress(e.target.value)} />
                    </td>
                </tr>
                <tr>
                    <td colSpan={2} align="center">
    <button type="button" onClick={saverecord}>
        create profile</button>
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
export default NewUser;