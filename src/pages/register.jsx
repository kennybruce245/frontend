import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptedTerms: false,
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (e) => {
    const { name, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.username || !form.email || !form.password || !form.confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!form.acceptedTerms) {
      setError("You must accept the terms and privacy policy.");
      return;
    }

    const userProfile = {
      firstName: form.firstName,
      lastName: form.lastName,
      username: form.username,
      email: form.email,
    };

    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("username", form.username);
    localStorage.setItem("userProfile", JSON.stringify(userProfile));
    navigate("/gallery");
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-left">
          <div className="register-branding">
            <h1>IWACU Arts</h1>
            <p>Where artists and collectors unite. Discover, create, and collect amazing artworks.</p>
            <button type="button" className="register-cta" onClick={() => navigate("/login")}>Sign In</button>
          </div>
        </div>

        <div className="register-right">
          <div className="form-title">Register</div>
          <form className="register-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="input-group">
                <input
                  className="form-input"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  placeholder="First Name"
                />
              </div>
              <div className="input-group">
                <input
                  className="form-input"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                />
              </div>
              <div className="input-group">
                <input
                  className="form-input"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="Username"
                />
              </div>
              <div className="input-group">
                <input
                  className="form-input"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="input-group">
                <input
                  className="form-input"
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Password"
                />
              </div>
              <div className="input-group">
                <input
                  className="form-input"
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm Password"
                />
              </div>
            </div>

            <label className="register-checkbox">
              <input
                type="checkbox"
                name="acceptedTerms"
                checked={form.acceptedTerms}
                onChange={handleCheckbox}
              />
              I accept Terms & Privacy
            </label>

            {error && <p className="error-text">{error}</p>}

            <button type="submit" className="submit-btn">SIGN UP</button>
          </form>

          <div className="bottom-text">
            Already a member? <span className="sign-in-link" onClick={() => navigate("/login")}>Sign in</span>
          </div>
        </div>
      </div>
    </div>
  );
}