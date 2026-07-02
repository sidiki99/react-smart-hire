
import { useEffect, useState } from "react";
import styles from "./Dashboard.module.css";

export default function Dashboard({ Loading }) {
  const [countApplication, setCountApplication] = useState(0);
 

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  useEffect(() => {
    const storedApplications =
      JSON.parse(localStorage.getItem("applications")) || [];

    setCountApplication(storedApplications.length);
  }, []);

  if (Loading) {
    return <h2>Loading...</h2>;
  }

  if (!currentUser) {
    return <h2>No User Logged In</h2>;
  }

  return (
    <div className={styles.container}>
      {/* LEFT SECTION */}
      <div className={styles.leftCol}>
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <span className={styles.statValue}>342</span>
              <span className={styles.badge}>+0.5%</span>
            </div>

            <div className={styles.statLabel}>
              Interview Schedules
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <span className={styles.statValue}>
                {countApplication}
              </span>
            </div>

            <div className={styles.statLabel}>
              Application Sent
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <span className={styles.statValue}>1,567k</span>

              <span
                className={`${styles.badge} ${styles.badgeNegative}`}
              >
                -2.0%
              </span>
            </div>

            <div className={styles.statLabel}>
              Profile Viewed
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <span className={styles.statValue}>437</span>
            </div>

            <div className={styles.statLabel}>
              Unread Messages
            </div>
          </div>
        </div>
      </div>

      <div className={styles.p_container}>
        <div className={styles.profileCard}>
          {/* PROFILE */}
          <div className={styles.topSection}>
            <img
              src={
                currentUser.image ||
                "https://i.pravatar.cc/48?u=499476"
              }
              alt="profile"
              className={styles.avatar}
            />

            <div className={styles.info}>
              <h2 className={styles.name}>
                {currentUser.name}
              </h2>

              <p className={styles.role}>
                {currentUser.role}
              </p>

              <p className={styles.location}>
                📍 {currentUser.location}
              </p>

              <button className={styles.updateBtn}>
                Update Profile
              </button>
            </div>
          </div>

          {/* SKILLS */}
          <div className={styles.skillsSection}>
            <div className={styles.skillsList}>
              <h3 className={styles.title}>Skills</h3>

              {currentUser.skills?.map(
                (skill, index) => (
                  <div
                    key={index}
                    className={styles.skillRow}
                  >
                    <span>{skill}</span>

                    <div className={styles.bar}>
                      <div
                        className={styles.fill}
                        style={{ width: "70%" }}
                      />
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

