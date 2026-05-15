import { FiBell,  FiUser } from 'react-icons/fi';
import styles from './AddJobs.module.css';

import { useEffect, useState } from "react";


export default function AddJobs(){
  const [submitData, setSubmitData] = useState(null);
  const BASE_URL = 'http://localhost:10000';
  const [formData, setFormData] = useState({
  companyName: "",
  position: "",
  category: "",
  jobType: "",
  vacancy: "",
  experience: "",
  postedDate: "",
  lastDate: "",
  salaryFrom: "",
  salaryTo: "",
  city: "",
  state: "",
  skills: "",
  education: "",
  description: "",
  status: "Active",
});

 function handleChange(e){
   const {name,value} = e.target;
  setFormData({
    ...formData,
    [name]:value
  })
 }

 async function handleSubmit(e){
  e.preventDefault();

  const newJob ={
    ...formData,
    skills:formData.skills.split(","),
   
  }
   setSubmitData(newJob);
}
  useEffect(() => {

  if (!submitData) return;

  async function addJob() {

    try {

      const res = await fetch(`${BASE_URL}/jobs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitData),
      });

      const data = await res.json();

      console.log(data);

      alert("Job Added Successfully");

    } catch (err) {
      console.log(err);
    }

  }

  addJob();

}, [submitData]);
  return(
    <div>
    
      <main className={styles.mainContent } >
        {/* Top Header */}
        <header className={styles.topHeader}>
          <div className={styles.headerLeft}>
            <h2>New Job</h2>
          </div>
          <div className={styles.headerRight}>
            <FiBell  className={styles.icon} />
            <div className={styles.profile}>
              <FiUser className={styles.icon} />
              <span>Profile</span>
            </div>
            
          </div>
          </header>
          
         
      <div className={styles.formContainer}>
      <form onSubmit={handleSubmit}>
        <div className={styles.grid}>
        
 {/* Row 3 */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
           Company Name <span className={styles.required}>*</span>
          </label>
          <input type="text"
           name="companyName" 
          value={formData.companyName}
          placeholder="Company Name" 
          onChange={handleChange}
          className={styles.inputField} />
        </div>
         {/* Row 3 */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Position<span className={styles.required}>*</span>
          </label>
          <input
            type="text"
            name="position"
            placeholder="Name"
            className={styles.inputField}
            value={formData.position}
            onChange={handleChange}
          />
        </div>
        {/* Row 2 */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Job Category <span className={styles.required}>*</span>
          </label>
          <select name="category"
            className={styles.selectField}
            value={formData.category}
            onChange={handleChange}
          >
            <option>Choose...</option>
            <option>QA Analyst</option>
             <option>IT Manager</option>
             <option>System Analyst</option>
              <option>Developer</option>
          </select>
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Job Type <span className={styles.required}>*</span>
          </label>
                    <select
            name="jobType"
            className={styles.selectField}
            value={formData.jobType}
            onChange={handleChange}
          >
            <option value="">Choose...</option>
            <option value="Full Time">Full Time</option>
            <option value="Part Time">Part Time</option>
            <option value="Freelancer">Freelancer</option>
          </select>
            
        </div>
        {/* Row 3 */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            No. of Vacancy <span className={styles.required}>*</span>
          </label>
          <input
            type="text"
            name="vacancy"
            placeholder="No of Vacancy"
            className={styles.inputField}
            value={formData.vacancy}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Select Experience <span className={styles.required}>*</span>
          </label>
                      <select
              name="experience"
              className={styles.selectField}
              value={formData.experience}
              onChange={handleChange}
            >
              <option value="">Choose...</option>
              <option value="6 mos">6 mos</option>
              <option value="1 yr">1 yr</option>
              <option value="2 yr">2 yr</option>
              <option value="3 yr">3 yr</option>
            </select>
        </div>

        {/* Row 4 */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Posted Date <span className={styles.required}>*</span>
          </label>
          <input
            type="date"
            name="postedDate"
            className={styles.inputField}
            value={formData.postedDate}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Last Date To Apply <span className={styles.required}>*</span>
          </label>
          <input
            type="date"
            name="lastDate"
            className={styles.inputField}
            value={formData.lastDate}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
          Salary From <span className={styles.required}>*</span>
          </label>
           <input
            type="number"
            name="salaryFrom"
            placeholder="$"
            className={styles.inputField}
            value={formData.salaryFrom}
            onChange={handleChange}
          />
        </div>
         {/* Row 3 */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Salary To<span className={styles.required}>*</span>
          </label>
          <input
            type="number"
            name="salaryTo"
            placeholder="$"
            className={styles.inputField}
            value={formData.salaryTo}
            onChange={handleChange}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>
            City Name <span className={styles.required}>*</span>
          </label>

          <input
            type="text"
            name="city"
            placeholder="Name"
            className={styles.inputField}
            value={formData.city}
            onChange={handleChange}
          />
        </div>

        {/* Row 3 */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            State Name<span className={styles.required}>*</span>
          </label>

          <input
            type="text"
            name="state"
            placeholder="Name"
            className={styles.inputField}
            value={formData.state}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Skills
            <span className={styles.required}>
              * (Required Formate :python,machine learning,mysql etc)
            </span>
          </label>

          <input
            type="text"
            name="skills"
            placeholder="python,machine learning,mysql etc"
            className={styles.inputField}
            value={formData.skills}
            onChange={handleChange}
          />
        </div>
         {/* Row 3 */}
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Education Level<span className={styles.required}>*</span>
          </label>
          <input
          type="text" 
          placeholder="Education" 
          className={styles.inputField} 
          value={formData.education}
          name="education"
          onChange={handleChange}/>
        </div>

         </div>
         <br></br>

         <div className={styles.formGroup}>
          <label className={styles.label}>
            Description<span className={styles.required}>*</span>
          </label>
          <textarea
          name="description"
          placeholder="Enter full job description..."
          className={styles.textArea}
          value={formData.description}
          onChange={handleChange}
        />
        </div>

       
        


        <div className={styles.footerContainer}>
      {/* Status Radio Section */}
      <div className={styles.statusGroup}>
        <span>Status:</span>
        
        <label className={styles.radioLabel}>
                  <input
          type="radio"
          name="status"
          value="Active"
          checked={formData.status === "Active"}
          onChange={handleChange}
        />
          <span className={styles.customRadio}></span>
          Active
        </label>

        <label className={styles.radioLabel}>
          <input
            type="radio"
            name="status"
            value="Inactive"
            checked={formData.status === "Inactive"}
            onChange={handleChange}
          />
          <span className={styles.customRadio}></span>
          In Active
        </label>
      </div>

      {/* Button Section */}
      <div className={styles.buttonRow}>
        <button type="button" className={styles.closeBtn}>Close</button>
        <button type="submit" className={styles.submitBtn}>Submit</button>
      </div>
    </div>



        
        </form>
        </div>

 </main>  
    </div>
    
  )
}