
import { useState } from "react";
import styles from "./Profile.module.css";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    location: "",
    skills: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      // Check if email already exists
      // const checkRes = await fetch(
      //   `http://localhost:10000/users?email=${form.email}`
      // );

      // const existingUsers = await checkRes.json();

      // if (existingUsers.length > 0) {
      //   alert("Email already registered");
      //   return;
      // }

      const newUser = {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
        location: form.location,
        skills: form.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter((skill) => skill !== "")
      };

      const res = await fetch(
        "http://localhost:10000/users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(newUser)
        }
      );

      if (res.ok) {
        alert("Signup Successful");
        navigate("/signin");
      } else {
        alert("Signup Failed");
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
                Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter Name"
                value={form.name}
                onChange={handleChange}
                className={styles.inputField}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Email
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
                Password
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

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Role
              </label>
              <input
                type="text"
                name="role"
                placeholder="React Developer"
                value={form.role}
                onChange={handleChange}
                className={styles.inputField}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Location
              </label>
              <input
                type="text"
                name="location"
                placeholder="Lodhran, Pakistan"
                value={form.location}
                onChange={handleChange}
                className={styles.inputField}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Skills
              </label>
              <input
                type="text"
                name="skills"
                placeholder="React, JavaScript, CSS"
                value={form.skills}
                onChange={handleChange}
                className={styles.inputField}
              />
            </div>

            <br />

            <div className={styles.buttonRow}>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => navigate("/signin")}
              >
                Login
              </button>

              <button
                type="submit"
                className={styles.submitBtn}
              >
                Signup
              </button>
            </div>

          </form>
        </div>
      </main>
    </div>
  );
}

