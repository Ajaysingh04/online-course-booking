import axios from 'axios';
import { useState } from 'react';
import { _apiurlbatch } from '../../api_urls';
import { Link } from "react-router-dom";

function AddBatch()
{
    const [batchtitle,setBatchTitle]=useState();
    const [startdate,setStartDate]=useState();
    const [facultyname,setFacultyName]=useState();
    const [batchstatus,setBastchStatus]=useState();
    const [output,setOutput]=useState();

    const savebatch=()=>{
        const batchdetails={"batchtitle":batchtitle,"startdate":startdate,
            "facultyname":facultyname,"batchstatus":0};
        
        axios.post(_apiurlbatch+"save",batchdetails).then((res)=>{
            setBatchTitle("");
            setStartDate("");
            setFacultyName("");
            setBastchStatus("");
            setOutput("Batch Added Successfully");
        }).catch((error)=>{
            console.log(error);
            setOutput("Try Again");
        });
    };

    return(
        <>
    <div id="tooplate_main_top"></div>        
    <div id="tooplate_main">
    	 <div class="col_w900 col_w900_last">
    		<div class="col_w580 float_l">
           <div class="con_tit_01">
             <Link to="/BatchList1">
                <span style={{fontSize:"18px"}}>Batch List</span></Link>
                <br></br>
               

            <span>Batch Entry Form</span></div>
           <form>
            <table border="1" align="center">
            <tr>
                <td>Batch Title</td>
                <td>
            <input type="text" value={batchtitle} 
               onChange={e=>setBatchTitle(e.target.value)} required/></td>
            </tr>
            <tr>
                <td>Start Date</td>
                <td><input type="date" value={startdate}
                onChange={e=>setStartDate(e.target.value)} required/></td>
            </tr>
            <tr>
                <td>Faculty Name</td>
                <td><input type="text" 
                value={facultyname} 
          onChange={e=>setFacultyName(e.target.value)} required/></td>
            </tr>
            <tr>
                <td colSpan={2}>
      <button type="button" onClick={savebatch}>Save</button>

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
export default AddBatch;