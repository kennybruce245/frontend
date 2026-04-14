import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaCog, FaArrowLeft } from "react-icons/fa";

export default function Settings({ theme, onThemeChange }) {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    notifications: true,
    emailUpdates: true,
    showProfile: true,
    darkMode: true,
    currency: "USD",
    itemsPerPage: 12,
  });

  useEffect(() => {
    const saved = localStorage.getItem("iwacuSettings");
    if (saved) {
      const parsed = JSON.parse(saved);
      setSettings(parsed);
      if (typeof onThemeChange === "function") {
        onThemeChange(parsed.darkMode ? "dark" : "light");
      }
    }
  }, [onThemeChange]);

  const handleToggle = (key) => {
    const updated = { ...settings, [key]: !settings[key] };
    setSettings(updated);
    localStorage.setItem("iwacuSettings", JSON.stringify(updated));
    if (key === "darkMode" && typeof onThemeChange === "function") {
      onThemeChange(updated.darkMode ? "dark" : "light");
    }
  };

  const handleChange = (key, value) => {
    const updated = { ...settings, [key]: value };
    setSettings(updated);
    localStorage.setItem("iwacuSettings", JSON.stringify(updated));
  };

  const handleResetDefaults = () => {
    const defaults = {
      notifications: true,
      emailUpdates: true,
      showProfile: true,
      darkMode: true,
      currency: "USD",
      itemsPerPage: 12,
    };
    setSettings(defaults);
    localStorage.setItem("iwacuSettings", JSON.stringify(defaults));
  };

  return (
    <div className="page page-center">
      <div className="settings-panel">
        <div className="settings-header">
          <button className="back-btn" onClick={() => navigate("/gallery")}>
            <FaArrowLeft />
          </button>
          <h2><FaCog /> Settings</h2>
        </div>

        <div className="settings-section">
          <h3>Notifications</h3>
          <div className="setting-item">
            <div className="setting-label">
              <span>Push Notifications</span>
              <p>Receive alerts for new artwork and updates</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={() => handleToggle("notifications")}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-label">
              <span>Email Updates</span>
              <p>Get weekly curated picks in your inbox</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={settings.emailUpdates}
                onChange={() => handleToggle("emailUpdates")}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-divider"></div>

        <div className="settings-section">
          <h3>Privacy & Profile</h3>
          <div className="setting-item">
            <div className="setting-label">
              <span>Public Profile</span>
              <p>Allow others to view your collection</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={settings.showProfile}
                onChange={() => handleToggle("showProfile")}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-divider"></div>

        <div className="settings-section">
          <h3>Appearance</h3>
          <div className="setting-item">
            <div className="setting-label">
              <span>Dark Mode</span>
              <p>Use dark theme for the platform</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={settings.darkMode}
                onChange={() => handleToggle("darkMode")}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-divider"></div>

        <div className="settings-section">
          <h3>Preferences</h3>
          <div className="setting-item">
            <div className="setting-label">
              <span>Currency</span>
              <p>Display prices in your preferred currency</p>
            </div>
            <select
              className="settings-select"
              value={settings.currency}
              onChange={(e) => handleChange("currency", e.target.value)}
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="XAF">XAF (Fr)</option>
              <option value="ZAR">ZAR (R)</option>
            </select>
          </div>

          <div className="setting-item">
            <div className="setting-label">
              <span>Items Per Page</span>
              <p>How many artworks to display in the gallery</p>
            </div>
            <select
              className="settings-select"
              value={settings.itemsPerPage}
              onChange={(e) => handleChange("itemsPerPage", parseInt(e.target.value))}
            >
              <option value={6}>6 items</option>
              <option value={12}>12 items</option>
              <option value={24}>24 items</option>
              <option value={48}>48 items</option>
            </select>
          </div>
        </div>

        <div className="settings-divider"></div>

        <div className="settings-actions">
          <button className="reset-btn" onClick={handleResetDefaults}>
            Reset to Defaults
          </button>
          <button className="primary-btn" onClick={() => navigate("/gallery")}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
