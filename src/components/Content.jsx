import { Outlet } from "react-router-dom"
import styles from "./Content.module.css"
import Footer from "./Footer"
export default function Content() {
  return (
    <div className={styles.content} >
   
      <Outlet  
      />
      <Footer/>
   
      
    </div>
  )
}
