
import { useNavigate ,useLocation} from "react-router-dom"

import styles from "./Header.module.css"
import { useState } from "react";

export default function Header() {
   const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();
   const location = useLocation();
 const pages = [
  { name: "Dashboard", path: "/" },
  { name: "Profile", path: "/profile" },
  { name: "Jobs", path: "/jobs" },
   { name: "Add Jobs", path: "/AddJobs" },
  { name: " My Applications", path: "/applications" },
   { name: "Logout", path: "/logout" },
];

function handleSearch(e) {
  const value = e.target.value;
  setQuery(value);

  if (value.trim() === "") {
    setResults([]);
    return;
  }

  const filtered = pages.filter((page) =>
    page.name.toLowerCase().includes(value.toLowerCase())
  );

  setResults(filtered);
}

  const titles = {
    "/": "Dashboard",
    "/jobs": "Jobs",
    "/profile": "Profile",
    "/AddJobs": "Add Job",
    "/logout":"Logout"
  };

  const pageTitle = titles[location.pathname] || "Page";

  // Browser tab title
  document.title = pageTitle;

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <img src="https://i.pravatar.cc/48?u=499476" className={styles.logo} onClick={()=> navigate("/")}     />
        <h2 style={{color:"#D43109"}}>smartHire</h2>
        <span className={styles.subtitle}>{pageTitle}</span>
      </div>

      {/* <div className={styles.search}>
        <input type="text" placeholder="Search..." />
      </div> */}

      <div className={styles.search}>
        <input
          type="text"
          placeholder="Search..."
          value={query}
          onChange={handleSearch}
        />

        {/* dropdown results */}
        {results.length > 0 && (
          <div className={styles.dropdown}>
            {results.map((item, index) => (
              <div
                key={index}
                className={styles.item}
                onClick={() => navigate(item.path)}
              >
                {item.name}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className={styles.right}>
        
         <img src="/icons/add.png" alt="profile" className={styles.avatar} onClick={()=> navigate("/AddJobs")} />
          <img src="/icons/message-dots.png" alt="profile" className={styles.avatar} />
        <img src="/icons/user.png" alt="profile" className={styles.avatar}  onClick={()=> navigate("/signin")} />
      </div>
    </header>
  )
}