import axios from 'axios';
import { useState } from 'react';
import { _apiurlcourse } from '../../api_urls';

function Success(){

    return(
        <>
    <div id="tooplate_main_top"></div>        
    <div id="tooplate_main">
    	 <div class="col_w900 col_w900_last"  style={{height:"400px"}}>
    		<div class="col_w580 float_l">
           <div class="con_tit_01"><span>Batch Booking Successfull</span></div>
                   
                    
            <div class="cleaner"></div>
           </div>	                       
			</div>
        <div class="cleaner"></div>
    </div>

        </>
    );
}
export default Success;