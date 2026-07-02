import { useNavigate } from "react-router-dom";
import styles from './Profile.module.css';

export default function Logout() {

  const navigate = useNavigate();

  function handleLogout() {

    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {

      localStorage.clear(); // or removeItem("user")

      navigate("/signin");
    }
  }

  return (
     <div>
                
                  <main className={styles.c_mainContent } >
           <div className={styles.formContainer}>
                  {/* <main className={styles.formMain } >
           <div className={styles.popup}> */}
                 <form >
                   {/* <div className={styles.grid}> */}
                   <div className={styles.formGroup}>
                     <label className={styles.label}>
                     Username <span className={styles.required}>*</span>
                     </label>
                    <input
                    type="text"
                      name="username"
                      placeholder="Username"
                     
                      className={styles.inputField}
                    />
                    </div>
                    
              <div className={styles.formGroup}>
                     <label className={styles.label}>
                    Password <span className={styles.required}>*</span>
                     </label>
        
                    <input
                      name="password"
                      type="password"
                      placeholder="Password"
                     
                      className={styles.inputField}
                    />
                    </div>
        
              <br></br>
              
                      
              
                      <div className={styles.footerContainer}>
                 
                    <div className={styles.buttonRow}>
                      <button type="button" className={styles.closeBtn}
                      onClick={() => navigate("/")}
                      >Close</button>
                      <button type="submit" className={styles.submitBtn} onClick={handleLogout}>Logout</button>
                    </div>
                  </div>
            
             
              
            </form>
            </div>
            </main>
            </div>
      
    
  );
}