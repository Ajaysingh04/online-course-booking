import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Menu.css";

function Menu() {
    const [role, setRole] = useState(null);
    const location = useLocation();

    useEffect(() => {
        setRole(localStorage.getItem("role"));
    }, [location.pathname]);

    const isActive = (path) => location.pathname === path ? "active" : "";

    return (
        <nav className="menu">
            <ul>

                {role === "admin" && (
                    <>
                        <li><Link className={isActive("/admin")} to="/admin">Admin Home</Link></li>
                        <li><Link className={isActive("/course")} to="/course">Course Mgt</Link></li>
                        <li><Link className={isActive("/addbatch")} to="/addbatch">Batch Mgt</Link></li>
                        <li><Link className={isActive("/studentlist")} to="/studentlist">Students Mgt</Link></li>
                        <li><Link className={isActive("/admissionlist")} to="/admissionlist">Batch Booking List</Link></li>
                        <li><Link to="/logout">Logout</Link></li>
                    </>
                )}

                {role === "student" && (
                    <>
                        <li><Link className={isActive("/student")} to="/student">Student Home</Link></li>
                        <li><Link className={isActive("/batchlist1")} to="/batchlist1">Batch List</Link></li>
                        <li><Link className={isActive("/courselist")} to="/courselist">Courses List</Link></li>
                        <li><Link to="/logout">Logout</Link></li>
                    </>
                )}

                {!role && (
                    <>
                        <li><Link className={isActive("/")} to="/">Home</Link></li>
                        <li><Link className={isActive("/courselist")} to="/courselist">Courses List</Link></li>
                        <li><Link className={isActive("/batchlist1")} to="/batchlist1">Batch List</Link></li>
                        <li><Link className={isActive("/newuser")} to="/newuser">New User</Link></li>
                        <li><Link className={isActive("/login")} to="/login">Login</Link></li>
                    </>
                )}

            </ul>
        </nav>
    );
}

export default Menu;