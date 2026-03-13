
import { Link, useLocation } from "react-router-dom";
 import { useState, useEffect } from "react";

 function Menu() {
     const [role, setRole] = useState(null);
    const location = useLocation();

    useEffect(() => {
setRole(localStorage.getItem("role"));
}, [location.pathname]);
     return (
         <div id="tooplate_menu">
             <ul>
                 {role === "admin" && (
                     <>
                         <li><Link to="/admin">Admin Home</Link></li>
                         <li><Link to="/course"> Course Mgt.</Link></li>
                         <li><Link to="/addbatch">Batch Mgt</Link></li>
                         <li><Link to="/studentlist">Students Mgt</Link></li>
                        <li><Link to="/logout">Logout</Link></li>
                     </>
                 )}
                 {role === "student" && (
                     <>
                         <li><Link to="/student">Student Home</Link></li>
                         <li><Link to="/batchlist1">Batch List</Link></li>
                         <li><Link to="/courselist">Courses List</Link></li>
                         <li><Link to="/logout">Logout</Link></li>
                     </>
                 )}
                 {!role && ( /*Visitor Menu */
                     <>
                         <li><a class="current"><Link to="/">Home</Link></a></li>
                         <li><Link to="/courselist">Courses List</Link></li>
                         <li><Link to="/batchlist1">Batch List</Link></li>
                         <li><Link to="/newuser">New User</Link></li>
                         <li><Link to="/login">Login</Link></li>
                     </>
                 )}
             </ul>
             <div class="cleaner"></div>
         </div>
     );
 }
export default Menu;
