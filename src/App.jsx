import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import AddJobs from "./pages/AddJobs"
import Profile from "./pages/Profile";
import Logout from "./pages/Logout";
import Login from "./pages/Login";
import PageNotFound from "./pages/PageNotFound";
import AppNav from "./components/AppNav";
import styles from './App.css';
import Jobs from "./pages/Jobs";
import { useEffect, useState } from "react";
import ApplyJob from "./pages/ApplyJob";
import Applications from "./pages/Applications";
import { AuthProvider } from "./components/contracts/FakeAuthContext";




export default function App(){
  const BASE_URL = 'http://localhost:10000';
  const [jobs,setJobs] =useState([]);
  const [users,setUsers] =useState([]);
  const [isLoading,setIsLoading]=useState(false);
  const [openPopup,setOpenPopup]= useState(false)
  const [selectedJob, setSelectedJob] = useState(null)
  const currentUser = users?.[0] || null;
  
  
  useEffect(function(){
    async function fetchJobs(){
      try{
        setIsLoading(true);
        const res = await fetch(`${BASE_URL}/jobs`)
        const data = await res.json();
        setJobs(data);

       
        const u_res = await fetch(`${BASE_URL}/users`)
        const u_data = await u_res.json();
        setUsers(u_data);

      }catch (error) {
          console.error("Error loading data:", error);
        }finally
      {
        setIsLoading(false)
      }
    }
      fetchJobs()

  },[])

  return(

    <div className={styles.body}>
      <AuthProvider> 
    
     
    <BrowserRouter>
     
  {openPopup && (
    <ApplyJob 
    setOpenPopup={setOpenPopup}
     selectedJob={selectedJob}
      currentUser={currentUser} />
  )}
    <Routes>
      <Route path="/" element={<AppNav />}>
        <Route index element={<Dashboard  
        isLoading={isLoading}
        
        users={users}/>} />
        <Route
          path="jobs"
          element={
            <Jobs
              jobs={jobs}
              isLoading={isLoading}
              setOpenPopup={setOpenPopup}
              setSelectedJob={setSelectedJob}
            />
          }
        />
        <Route path="AddJobs" element={<AddJobs/>} />
        <Route path="profile" element={<Profile />} />
        <Route path="logout" element={<Logout />} />
         <Route path="login" element={<Login />} />
        <Route path="*" element={<PageNotFound />} />
        <Route path="applications" element={<Applications 
        
        />} />
      </Route>
    </Routes>
    </BrowserRouter>
    </AuthProvider>
    
    </div>
  )
}