import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./LoginScreen.module.css";

function LoginScreen() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = () => {
    navigate("/account-settings");
  };

  return (
    <div className={styles.screen}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>
          Signin to your<br />PopX account
        </h1>
        <p className={styles.subtitle}>
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
      </div>

      {/* Form */}
      <div className={styles.form}>
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Email Address</label>
          <input
            type="email"
            name="email"
            className={styles.input}
            placeholder="Enter email address"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label}>Password</label>
          <input
            type="password"
            name="password"
            className={styles.input}
            placeholder="Enter password"
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <button className={styles.btnLogin} onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

export default LoginScreen;
