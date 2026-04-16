import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (e) => {
    const { name, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/users/login", {
        email: form.email,
        password: form.password,
      });

      if (response.data.user) {
        const user = response.data.user;
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("username", user.name);
        localStorage.setItem("email", user.email);
        localStorage.setItem("userId", user.id);
        localStorage.setItem("userRole", user.role || 'collector');
        localStorage.setItem("rememberMe", form.rememberMe.toString());

        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError(err.response?.data?.message || "Login failed. Invalid email or password.");
    } finally {
      setLoading(false);
    }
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
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  disabled={loading}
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
                  disabled={loading}
                />
              </div>
            </div>

            <label className="register-checkbox">
              <input
                type="checkbox"
                name="rememberMe"
                checked={form.rememberMe}
                onChange={handleCheckbox}
                disabled={loading}
              />
              Remember me
            </label>

            {error && <p className="error-text">{error}</p>}

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "SIGNING IN..." : "SIGN IN"}
            </button>
          </form>

          <div className="bottom-text">
            Don't have an account? <span className="sign-in-link" onClick={() => navigate("/register")}>Sign up</span>
          </div>
        </div>
      </div>
    </div>
  );
}
