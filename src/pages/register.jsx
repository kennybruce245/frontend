import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    telephone: "",
    idNumber: "",
    password: "",
    role: "collector",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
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

    if (!form.name || !form.email || !form.telephone || !form.idNumber || !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/users", {
        name: form.name,
        email: form.email,
        telephone: form.telephone,
        idNumber: form.idNumber,
        password: form.password,
        role: form.role,
      });

      if (response.status === 200 || response.status === 201) {
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("username", form.name);
        localStorage.setItem("email", form.email);
        localStorage.setItem("userId", response.data.userId);
        localStorage.setItem("userRole", form.role);
        localStorage.setItem("rememberMe", "false");
        setSuccess("Account created successfully. Redirecting to dashboard...");
        setError("");

        setTimeout(() => {
          navigate("/dashboard");
        }, 1200);
      }
    } catch (err) {
      console.error("Registration error:", err);
      setError(err.response?.data?.message || "Registration failed. Please try again.");
      setSuccess("");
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
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  disabled={loading}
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
                  disabled={loading}
                />
              </div>
              <div className="input-group">
                <input
                  className="form-input"
                  name="telephone"
                  value={form.telephone}
                  onChange={handleChange}
                  placeholder="Telephone"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="input-group">
                <input
                  className="form-input"
                  name="idNumber"
                  value={form.idNumber}
                  onChange={handleChange}
                  placeholder="ID Number"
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

            <div className="input-group">
              <select
                className="form-input"
                name="role"
                value={form.role}
                onChange={handleChange}
                disabled={loading}
              >
                <option value="collector">I'm a Collector</option>
                <option value="artist">I'm an Artist</option>
              </select>
            </div>

            {error && <p className="error-text">{error}</p>}
            {success && <p className="success-text">{success}</p>}

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "GETTING STARTED..." : "GET STARTED"}
            </button>
          </form>

          <div className="bottom-text">
            Already a member? <span className="sign-in-link" onClick={() => navigate("/login")}>Sign in</span>
          </div>
        </div>
      </div>
    </div>
  );
}