import axios from 'axios';
import { _apiurlbatch } from '../../api_urls';
import { useSearchParams } from 'react-router-dom';
import { _apiurladmission } from '../../api_urls';
import { _apiUrluser } from '../../api_urls';
import { useState, useEffect, use } from 'react';
import { useNavigate } from 'react-router-dom';


//useEffect is a hook to fetch record from API.its a hook of 
// function component
function Admission() {
    //For declare search parameter

    const [searchParams] = useSearchParams();

    //For fetch query string data

    const id = searchParams.get('id');

    const [output, setOutput] = useState(null);
    const [batchtitle, setbatchtitle] = useState();
    const [message, setMessage] = useState();
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            axios.get(_apiurlbatch + "fetchrecord", {
                params: { id }
            })

                .then((result) => {
                    setOutput(result.data);

                })

                .catch(() => {
                    setOutput(null);
                });
        }
    }, [id]);
     //For save record

  const saverecord = (e) => {
    //for get email from localstorage

    const email = localStorage.getItem("email");
    console.log("emailid-"+email);

    const admissiondetail={"batchid":id,"email":email};

    axios.post(_apiurladmission + "save", admissiondetail)
      .then((result) => {
        setbatchtitle("");
        setMessage("Batch Booking Successful");
        //for redirect to success component
        navigate("/Student");
      })
      .catch((error) => {
        console.log("Try Again");
        setMessage("Try Again");
      });
    }


        return (
    <>
                <div id="tooplate_main_top"></div>
                <div id="tooplate_main">
                    <div class="col_w900 col_w900_last">
                        <div class="col_w580 float_l">
                            <div class="con_tit_01"><span>Admission Form</span>
                                {output ? (
                                    <div>
                                        <form>
                                            <table border="1" align="center">

                                                <tr>
                                                    <td>Batch Id</td>
                                                    <td><input type="text" value={output._id} /></td>
                                                </tr>

                                                <tr>
                                                    <td>Batch Title</td>
                                                    <td><input type="text" value={output.batchtitle} onChange={e => setbatchtitle(e.target.value)} /></td>
                                                </tr>

                                                <tr>
                                                    <td>Start Date</td>
                                                    <td><input type="text" value={output.startdate} /></td>
                                                </tr>

                                                <tr>
                                                    <td>Faculty Name</td>
                                                    <td><input type="text" value={output.facultyname} /></td>
                                                </tr>

                                                <tr>

                                                    <td colSpan="2" align="center">
                                                        <button type="button" onClick={saverecord} >Book Batch</button> </td>
                                                </tr>
                                            </table>
                                        </form>
                                    </div>
                                ) : (
                                    <p>No Record Found</p>
                                )}

                                <fornt color="red">{setMessage}</fornt>

                                    </div>
                                     
                                <div>
                                          

                                           



                                <div class="cleaner"></div>
                            </div>


                        </div>
                        <div class="cleaner"></div>
                    </div>
                      </div>
                 </>
                 

           

                );
          
        }
 
export default Admission;   