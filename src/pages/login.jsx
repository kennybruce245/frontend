import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    rememberMe: false,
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
    if (!form.username || !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("username", form.username);
    navigate("/gallery");
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-left">
          <div className="register-branding">
            <h1>IWACU Arts</h1>
            <p>Sign in to your account and explore amazing artworks.</p>
            <button type="button" className="register-cta" onClick={() => navigate("/register")}>Create Account</button>
          </div>
        </div>

        <div className="register-right">
          <div className="form-title">Sign In</div>
          <form className="register-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="input-group">
                <input
                  className="form-input"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="Username or Email"
                />
              </div>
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
            </div>

            <label className="register-checkbox">
              <input
                type="checkbox"
                name="rememberMe"
                checked={form.rememberMe}
                onChange={handleCheckbox}
              />
              Remember me
            </label>

            {error && <p className="error-text">{error}</p>}

            <button type="submit" className="submit-btn">SIGN IN</button>
          </form>

          <div className="bottom-text">
            Don't have an account? <span className="sign-in-link" onClick={() => navigate("/register")}>Sign up</span>
          </div>
        </div>
      </div>
    </div>
  );
}
