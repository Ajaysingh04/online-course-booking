import logo from './logo.svg';
import './App.css';
import Header from './Components/HeaderComponent/Header';
import Menu from './Components/MenuComponent/Menu';
import Middle from './Components/MiddleComponent/Middle';
import Main from './Components/MainComponent/Main';
import Footer from './Components/FooterComponent/Footer';
import CourseList from './Components/CourseListComponent/CourseList';
import { Routes,Route } from 'react-router-dom';
import NewUser from './Components/UserComponent/NewUser';
import Login from './Components/LoginComponent/Login';
import Course from './Components/CourseComponent/Course';
import StudentList from './Components/StudentListComponent/StudentList';
import Admin from './Components/AdminComponent/Admin';
import Student from './Components/StudentComponent/Student';
import Logout from './Components/LogoutComponent/Logout';
import AddBatch from './Components/BatchComponent/AddBatch';
import BatchList1 from './Components/BatchListComponent1/BatchList1';
import Admission from './Components/AdmissionComponent/Admission';
import Success from './Components/SuccessComponent/Success';

function App() {

return (
    <div id="tooplate_wrapper"> 
     <Header/>
     <Menu/>
     <Middle/>
     <Routes>
      <Route path="/" element={<Main/>}></Route>      
      <Route path="courselist/" element={<CourseList/>}></Route>      
      <Route path="newuser/" element={<NewUser/>}></Route>
      <Route path="login/" element={<Login/>}></Route>
      <Route path="course/" element={<Course/>}></Route>
      <Route path="studentlist/" element={<StudentList/>}></Route>
      <Route path="admin/" element={<Admin/>}></Route>
      <Route path="student/" element={<Student/>}></Route>
      <Route path="logout/" element={<Logout/>}></Route>
      <Route path=" addbatch/" element={<AddBatch/>}></Route>
       <Route path="batchlist1/" element={<BatchList1/>}></Route>
       <Route path="admission/" element={<Admission/>}></Route>
       <Route path="success/" element={<Success/>}></Route>

     </Routes>     
    <Footer/>
    </div>
  );
}
export default App;
