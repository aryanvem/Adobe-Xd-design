import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./CreateAccountScreen.module.css";

const INITIAL_FORM = {
  fullName: "Aryan Kumar Verma",
  phone: "",
  email: "aryan@gmail.com",
  password: "",
  company: "",
  isAgency: "yes",
};

function CreateAccountScreen() {
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL_FORM);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    navigate("/account-settings", {
      state: {
        profile: {
          name: form.fullName,
          email: form.email,
        },
      },
    });
  };

  return (
    <div className={styles.screen}>
      {/* Scrollable area */}
      <div className={styles.scrollArea}>
        <h1 className={styles.title}>
          Create your<br />PopX account
        </h1>

        {/* Full Name */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>
            Full Name<span className={styles.required}>*</span>
          </label>
          <input
            type="text"
            name="fullName"
            className={styles.input}
            value={form.fullName}
            onChange={handleChange}
          />
        </div>

        {/* Phone */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>
            Phone number<span className={styles.required}>*</span>
          </label>
          <input
            type="tel"
            name="phone"
            className={styles.input}
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        {/* Email */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>
            Email address<span className={styles.required}>*</span>
          </label>
          <input
            type="email"
            name="email"
            className={styles.input}
            value={form.email}
            onChange={handleChange}
          />
        </div>

        {/* Password */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>
            Password<span className={styles.required}>*</span>
          </label>
          <input
            type="password"
            name="password"
            className={styles.input}
            value={form.password}
            onChange={handleChange}
          />
        </div>

        {/* Company */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Company name</label>
          <input
            type="text"
            name="company"
            className={styles.input}
            value={form.company}
            onChange={handleChange}
          />
        </div>

        {/* Agency radio */}
        <div className={styles.agencyGroup}>
          <p className={styles.agencyQuestion}>
            Are you an Agency?<span className={styles.required}>*</span>
          </p>
          <div className={styles.radioRow}>
            {["yes", "no"].map((val) => (
              <label key={val} className={styles.radioLabel}>
                <input
                  type="radio"
                  name="isAgency"
                  value={val}
                  checked={form.isAgency === val}
                  onChange={handleChange}
                  className={styles.radioNative}
                />
                <span className={styles.radioCustom} />
                {val.charAt(0).toUpperCase() + val.slice(1)}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky footer button */}
      <div className={styles.footer}>
        <button className={styles.btnCreate} onClick={handleSubmit}>
          Create Account
        </button>
      </div>
    </div>
  );
}

export default CreateAccountScreen;
