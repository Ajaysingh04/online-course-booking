import { useState,useEffect } from 'react';
import axios from 'axios';
import { _apiurluser } from '../../api_urls';
import { Link,useNavigate } from 'react-router-dom';

function StudentList(){
    const navigate=useNavigate();

    const [userDetail,setUserDetail]=useState([]);

    useEffect(()=>{
        axios.get(_apiurluser+"fetch?role=student").then((result)=>{
            console.log(result.data);
            setUserDetail(result.data);
        }).catch((error)=>{
            console.log(error);
        });
    });

    //coding for change status................................
    const changeStatus=(_id,status)=>{
        if(status=="active")
        {
   let updateDetails={"condition_obj":{"_id":_id},"content_obj":{"status":1}};
 axios.patch(_apiurluser+"update",updateDetails).then((response)=>{
 navigate("/studentlist");
          });
        }
        else if(status=="inactive")
        {
 let updateDetails={"condition_obj":{"_id":_id},"content_obj":{"status":0}};
          axios.patch(_apiurluser+"update",updateDetails).then((response)=>{
            navigate("/studentlist");
          });
        }
        else
        {
          let deleteDetails={"data":{"_id":_id}};
          axios.delete(_apiurluser+"delete",deleteDetails).then((response)=>{
            navigate("/studentlist");
          });
        }
       };
    //........................................................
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
    <div class="con_tit_01"><span>Student List</span></div>
    
    <table border="1" align="center">
        <tr>            
            <th>Name</th>            
            <th>Mobile no.</th>
            <th>Address</th>
            <th>Email id</th>
            <th>Role</th>
            <th colSpan={2}>Option</th>
        </tr>
        
            {
                userDetail.map((row)=>(
                    <tr>
                        <td>{ row.name }</td>                                              
                        <td>{ row.mobile }</td>
                        <td>{ row.address }</td>
                        <td>{ row.email }</td>
                        <td>{ row.role }</td>
                        <td>
                        { row.status==1 && 
                            <p style={{"color":"green"}} >Active</p>
                        }   
    
                        { row.status==0 && 
                            <p style={{"color":"red"}} >InActive</p>
                        } 

        </td>
        <td>
        { row.status==1 && 
        <Link onClick={()=>{ changeStatus(row._id,'inactive') }} >
            <font color="blue">Change Status</font></Link>
    }
    { row.status==0 && 
        <Link onClick={()=>{ changeStatus(row._id,'active') }} >
            <font color="blue">Change Status</font></Link>
    }
    <br/> 
     <Link onClick={()=>{ changeStatus(row._id,'delete') }} >
     <font color="red">Delete User</font></Link>
     </td>


                    </tr>
                ))
            }
        
    </table>    

      
                    <div class="cleaner"></div>
           </div>
	        
                
			</div>
        <div class="cleaner"></div>
    </div>
</>
)
}
export default StudentList;