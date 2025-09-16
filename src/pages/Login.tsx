import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import './LoginPage.css'; // You can create this CSS based on the reference page

export default function Login() {
  const [activeTab, setActiveTab] = useState<"admin" | "donor">("admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState("");
  const navigate = useNavigate();

  function generateCaptcha() {
    return Math.random().toString(36).substring(2, 8);
  }

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaInput("");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (captcha !== captchaInput) {
      alert("Captcha does not match!");
      return;
    }

    if (!username || !password) {
      alert("Please enter valid credentials");
      return;
    }

    // Simulated token
    const token = "dummy_jwt_token";

    // Map tab to role
    const role = activeTab === "admin" ? "Admin" : "Donor";

    // Save token & role
    localStorage.setItem("token", token);
    localStorage.setItem("userRole", role);

    // Redirect
    if (role === "Admin") navigate("/dashboard", { replace: true });
    else navigate("/donor-dashboard", { replace: true });
  };

  return (
    <div className="login-container">
      {/* Logo */}
      <img src={logo} alt="Logo" className="login-logo" />

      {/* Title */}
      <h2 className="login-title">Soochak Bharat Portal</h2>
      <p className="login-subtitle">Track and Manage Donations & Animals</p>

      {/* Role Tabs */}
      <div className="login-tabs">
        {["admin", "donor"].map((tab) => (
          <button
            key={tab}
            type="button"
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab as "admin" | "donor")}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Form */}
      <form onSubmit={handleLogin} className="login-form">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="login-input"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
        />

        {/* Captcha */}
        <div className="captcha-container">
          <div className="captcha-code">{captcha}</div>
          <button type="button" className="captcha-refresh" onClick={refreshCaptcha}>
            Refresh
          </button>
        </div>
        <input
          type="text"
          placeholder="Enter captcha code"
          value={captchaInput}
          onChange={(e) => setCaptchaInput(e.target.value)}
          className="login-input"
        />

        {/* Submit */}
        <button type="submit" className="login-button">
          Sign In as {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
        </button>
      </form>

      {/* Footer */}
      <p className="login-footer">
        Don’t have an account? <a href="#">Create Account</a>
      </p>
    </div>
  );
}
