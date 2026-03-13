import logo from './logo.svg';
import './App.css';
import Header from './Components/HeaderComponent/Header';
import Menu from './Components/MenuComponent/Menu';
import Middle from './Components/MiddleComponent/Middle';
import Main from './Components/MainComponent/Main';
import Footer from './Components/FooterComponent/Footer';
import Register from './Components/RegisterComponent/Register';
import Login from './Components/LoginComponent/Login';
import Course from './Components/CourseComponent/Course';
import Batch from './Components/BatchComponent/Batch';
import BatchList from './Components/BatchListComponent/BatchList';
import Student from './Components/StudentComponent/Student';
import Admission from './Components/AdmissionComponent/Admission';
import Success from './Components/SuccessComponent/Success';
import Logout from './Components/LogoutComponent/Logout';
import BatchList1 from './Components/BatchListComponent1/BatchList1';
import UpdateProfile from './Components/UpdateComponent/UpdateProfile';
import AdminHome from './Components/AdminComponent/AdminHome';
//import BatchList2 from './Components/BatchListComponent2/BatchList2';
import AdmissionList from './Components/AdmissionListComponent/AdmissionList';
import Forgetpwd from './Components/PasswordComponent/Forgetpwd';
import VerifyOtp from './Components/VerifyComponent/VerifyOtp';

import { Routes,Route } from 'react-router-dom';

function App() {

return (
    <div id="tooplate_wrapper"> 
     <Header/>
     <Menu/>
     <Middle/>
     <Routes>
      <Route path="/" element={<Main/>}></Route>      
      <Route path="/register" element={<Register/>}></Route>      
      <Route path="/login" element={<Login/>}></Route>      
      <Route path="/course" element={<Course/>}></Route> 
      <Route path="/logout" element={<Logout/>}></Route> 
      <Route path="/batchlist1" element={<BatchList1/>}></Route> 
      <Route path="/admission" element={<Admission/>}></Route> 
      <Route path="/success" element={<Success/>}></Route>
      <Route path="/updateprofile" element={<UpdateProfile/>}></Route>
      <Route path="/admissionlist" element={<AdmissionList/>}></Route>
      <Route path="/forgetpwd" element={<Forgetpwd/>}></Route>
      <Route path="/verifyotp" element={<VerifyOtp/>}></Route>
     </Routes>
    <Footer/>
    </div>
  );
}
export default App;

