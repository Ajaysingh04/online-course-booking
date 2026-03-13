import axios from 'axios';
import { useState,useEffect } from 'react';
import { _apiurlcourse } from '../../api_urls';

//useEffect is a hook to fetch record from API.its a hook of 
// function component

function CourseList(){
    const [coursedetail,setcoursedetail]=useState([]);

    useEffect(()=>{
        axios.get(_apiurlcourse+"fetch").then((result)=>{
        console.log(result.data);
        setcoursedetail(result.data);
         }).catch((error)=>{
            console.log(error);       
             
    });
    });

    return(
    <>
    <div id="tooplate_main_top"></div>        
    <div id="tooplate_main">
    	 <div class="col_w900 col_w900_last">
    		<div class="col_w580 float_l">
                    <div class="con_tit_01"><span>Course List</span></div>
                    <table border="1">
                    <tr>
                        <th>course id</th>
                        <th>course name</th>
                        <th>duration</th>
                        <th>fees</th>
                        <th>course module</th>
                    </tr>
                    
                        {
                            coursedetail.map((row)=>(
                                <tr>
                                    <td>{ row._id }</td>
                                    <td>{ row.coursename }</td>
                                    <td>{ row.duration }</td>
                                    <td>{ row.fees }</td>
                                    <td>{ row.coursemodule }</td>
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

    );
}
export default CourseList;