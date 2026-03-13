import axios from 'axios';
import { useState,useEffect, use } from 'react';
import { _apiurlbatch } from '../../api_urls';
import {Link,useNavigate} from 'react-router-dom';

//useEffect is a hook to fetch record from API.its a hook of 
// function component
function BatchList1(){

    const Navigate=use
    const [batchdetail,setbatchdetail]=useState([]);

    useEffect(()=>{
        axios.get(_apiurlbatch+"fetch").then((result)=>{
        console.log(result.data);
        setbatchdetail(result.data);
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
                    <div class="con_tit_01"><span>Batch List</span></div>
                    <table border="1">
                    <tr>
                        <th>Batch id</th>
                        <th>Batch title</th>
                        <th>start date</th>
                        <th>faculty name</th>   
                        <th colSpan={2}>option</th>                    
                    </tr>
                    
                        {
                            batchdetail.map((row)=>(
                                <tr>
                                    <td>{ row._id }</td>
                                    <td>{ row.batchtitle }</td>
                                    <td>{ row.startdate }</td>
                                    <td>{ row.facultyname }</td>  
                                    <td>
                                        <Link to={`/admission?id=${row._id}`}>Select Batch</Link>
                                        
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

    );
}
export default BatchList1;