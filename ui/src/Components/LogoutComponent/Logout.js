import { Navigate } from "react-router-dom";
import {  useEffect } from "react";

function Logout(){
    useEffect(() => {
        localStorage.clear();
    }, []);

    return(
        <div>
            <Navigate to="/login" replace />
        </div>
    );    
}
export default Logout;
