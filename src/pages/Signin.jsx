
import { useState } from "react";
import styles from "./Profile.module.css";
import { useNavigate } from "react-router-dom";

export default function Signin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const res = await fetch(
        `http://localhost:10000/users?email=${form.email}&password=${form.password}`
      );

      const users = await res.json();

      if (users.length > 0) {
        localStorage.setItem(
          // "user",
           "currentUser",
          JSON.stringify(users[0])
        );

        alert("Login Successful");
        navigate("/");
      } else {
        alert("Invalid Email or Password");
      }
    } catch (error) {
      console.log(error);
      alert("Server Error");
    }
  }

  return (
    <div>
      <main className={styles.formMain}>
        <div className={styles.popup}>
          <form onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Email <span className={styles.required}>*</span>
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                value={form.email}
                onChange={handleChange}
                className={styles.inputField}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Password <span className={styles.required}>*</span>
              </label>

              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                value={form.password}
                onChange={handleChange}
                className={styles.inputField}
                required
              />
            </div>

            <br />

            <div className={styles.footerContainer}>
              <div className={styles.buttonRow}>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={() => navigate("/signup")}
                >
                  Signup
                </button>

                <button
                  type="submit"
                  className={styles.submitBtn}
                >
                  Login
                </button>
              </div>
            </div>

          </form>
        </div>
      </main>
    </div>
  );
}

