import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import styles from "./AccountSettingsScreen.module.css";

const DEFAULT_AVATAR_URL = "https://randomuser.me/api/portraits/men/75.jpg";
const DEFAULT_PROFILE = {
  name: "Aryan Kumar Verma",
  email: "aryan@gmail.com",
  bio:
    "Building a focused PopX profile with editable details and a professional profile picture.",
};

function AccountSettingsScreen() {
  const location = useLocation();
  const fileRef = useRef(null);
  const uploadedAvatarRef = useRef(null);
  const [profile, setProfile] = useState({
    ...DEFAULT_PROFILE,
    ...location.state?.profile,
  });
  const [draftProfile, setDraftProfile] = useState(profile);
  const [avatarUrl, setAvatarUrl] = useState(DEFAULT_AVATAR_URL);
  const [isEditing, setIsEditing] = useState(false);

  const handleDraftChange = (e) => {
    const { name, value } = e.target;
    setDraftProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    if (uploadedAvatarRef.current) {
      URL.revokeObjectURL(uploadedAvatarRef.current);
    }

    const nextAvatarUrl = URL.createObjectURL(file);
    uploadedAvatarRef.current = nextAvatarUrl;
    setAvatarUrl(nextAvatarUrl);
  };

  useEffect(() => {
    return () => {
      if (uploadedAvatarRef.current) {
        URL.revokeObjectURL(uploadedAvatarRef.current);
      }
    };
  }, []);

  const handleEdit = () => {
    setDraftProfile(profile);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setDraftProfile(profile);
    setIsEditing(false);
  };

  const handleSave = () => {
    setProfile(draftProfile);
    setIsEditing(false);
  };

  return (
    <div className={styles.screen}>
      <header className={styles.header}>
        <h2 className={styles.headerTitle}>Account Settings</h2>
      </header>

      <section className={styles.profileSection}>
        <div className={styles.profileRow}>
          <div className={styles.avatarWrapper}>
            <img
              src={avatarUrl}
              alt={profile.name}
              className={styles.avatarImg}
            />
            <button
              type="button"
              className={styles.cameraBtn}
              onClick={() => fileRef.current?.click()}
              aria-label="Change profile photo"
            >
              <CameraIcon />
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              hidden
            />
          </div>

          <div className={styles.profileInfo}>
            {isEditing ? (
              <div className={styles.editFields}>
                <input
                  className={styles.profileInput}
                  name="name"
                  value={draftProfile.name}
                  onChange={handleDraftChange}
                  aria-label="Profile name"
                />
                <input
                  className={styles.profileInput}
                  name="email"
                  type="email"
                  value={draftProfile.email}
                  onChange={handleDraftChange}
                  aria-label="Profile email"
                />
              </div>
            ) : (
              <>
                <p className={styles.profileName}>{profile.name}</p>
                <p className={styles.profileEmail}>{profile.email}</p>
              </>
            )}
          </div>
        </div>

        {isEditing ? (
          <textarea
            className={styles.bioInput}
            name="bio"
            value={draftProfile.bio}
            onChange={handleDraftChange}
            aria-label="Profile bio"
          />
        ) : (
          <p className={styles.bio}>{profile.bio}</p>
        )}

        <div className={styles.actions}>
          {isEditing ? (
            <>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={handleCancel}
              >
                Cancel
              </button>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={handleSave}
              >
                Save
              </button>
            </>
          ) : (
            <button
              type="button"
              className={styles.primaryBtn}
              onClick={handleEdit}
            >
              Edit Profile
            </button>
          )}
        </div>

        <div className={styles.divider} />
      </section>
    </div>
  );
}

function CameraIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2v11Z"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="13"
        r="4"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default AccountSettingsScreen;
