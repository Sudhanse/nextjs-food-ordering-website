"use client";

import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [saved, setSaved] = useState(false);

  // Load profile from browser storage
  useEffect(() => {
    const data = localStorage.getItem("customerProfile");

    if (data) {
      setProfile(JSON.parse(data));
    }
  }, []);

  // Handle input
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });

    setSaved(false);
  };

  // Save profile
  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "customerProfile",
      JSON.stringify(profile)
    );

    setSaved(true);
    alert("Profile updated successfully!");
  };

  return (
    <div className="profile-container">
      <h1>My Profile</h1>

      <form onSubmit={handleSubmit} className="profile-form">
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          value={profile.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={profile.email}
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={profile.phone}
          onChange={handleChange}
        />

        <label>Delivery Address</label>
        <textarea
          name="address"
          value={profile.address}
          onChange={handleChange}
          rows="4"
        />

        <button type="submit">Save Profile</button>

        {saved && <p>Profile saved successfully!</p>}
      </form>
    </div>
  );
}