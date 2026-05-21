import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./WelcomeScreen.module.css";

function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <div className={styles.screen}>
      {/* Push content to bottom */}
      <div className={styles.spacer} />

      <div className={styles.textBlock}>
        <h1 className={styles.title}>Welcome to PopX</h1>
        <p className={styles.subtitle}>
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
      </div>

      <div className={styles.buttonGroup}>
        <button
          className={`${styles.btn} ${styles.btnPrimary}`}
          onClick={() => navigate("/create-account")}
        >
          Create Account
        </button>
        <button
          className={`${styles.btn} ${styles.btnSecondary}`}
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default WelcomeScreen;
