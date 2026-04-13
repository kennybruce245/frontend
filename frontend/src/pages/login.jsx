import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });

  const handleLoginChange = e => setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    navigate("/gallery");
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-column auth-column-left">
          <div className="branding-panel">
            <span className="brand-title">Romanchat</span>
            <p className="brand-copy">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum vestibulum.
            </p>
            <button className="btn btn-primary btn-large" type="button">
              GET STARTED
            </button>
          </div>

          <div className="divider-section">
            <span className="divider-line" />
          </div>

          <div className="register-panel">
            <h3>Register</h3>
            <p className="panel-subtitle">Create your account. It's free and only takes a minute.</p>
            <div className="form-grid">
              <label className="input-group">
                <span>First Name</span>
                <input type="text" placeholder="Jane" />
              </label>
              <label className="input-group">
                <span>Last Name</span>
                <input type="text" placeholder="Doe" />
              </label>
              <label className="input-group full-width">
                <span>Username</span>
                <input type="text" placeholder="janedoe" />
              </label>
              <label className="input-group full-width">
                <span>Password</span>
                <input type="password" placeholder="••••••••" />
              </label>
            </div>
            <p className="small-text">Accept the Terms of Use and Privacy Policy</p>
            <div className="button-row">
              <button className="btn btn-secondary" type="button">Agree</button>
              <button className="btn btn-primary" type="button">Sign Up</button>
            </div>
            <p className="small-text center-text">or signup with</p>
            <button className="btn btn-primary btn-full" type="button">sign up now</button>
          </div>
        </div>

        <div className="auth-column auth-column-right">
          <div className="signin-panel">
            <h3>Sign in to your account</h3>
            <form className="auth-form" onSubmit={handleSubmit}>
              <label className="input-group">
                <span>Username</span>
                <input
                  name="username"
                  value={loginForm.username}
                  onChange={handleLoginChange}
                  type="text"
                  placeholder="janedoe"
                />
              </label>
              <label className="input-group">
                <span>Password</span>
                <input
                  name="password"
                  value={loginForm.password}
                  onChange={handleLoginChange}
                  type="password"
                  placeholder="••••••••"
                />
              </label>
              <button className="btn btn-primary btn-full" type="submit">SUBMIT</button>
            </form>

            <div className="line-options">
              <span>Sign In</span>
              <span className="option-divider">or</span>
              <span>Sign Up</span>
              <span className="option-divider">or</span>
              <span>Forgot password?</span>
            </div>

            <div className="secondary-form">
              <p className="section-caption">or</p>
              <label className="input-group">
                <span>Email</span>
                <input type="email" placeholder="email@example.com" />
              </label>
              <label className="input-group">
                <span>Password</span>
                <input type="password" placeholder="••••••••" />
              </label>
              <label className="input-group">
                <span>Confirm Password</span>
                <input type="password" placeholder="••••••••" />
              </label>
              <p className="small-text">Incorporate The Terms of Use and Privacy Policy</p>
              <button className="btn btn-primary btn-full" type="button">SIGN UP</button>
              <p className="alt-action">
                Already a member? <a href="/login">Sign In</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
