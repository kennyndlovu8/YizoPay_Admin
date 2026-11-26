
import { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (event) => {
    event.preventDefault();

    alert(
      "Login interface is ready. Backend authentication is not connected yet."
    );
  };

  const handleForgotPassword = (event) => {
    event.preventDefault();

    alert("Forgot password functionality will be added later.");
  };

  const handleRegister = (event) => {
    event.preventDefault();

    alert("Admin registration functionality will be added later.");
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: Arial, Helvetica, sans-serif;
          background-color: #f4f6fa;
        }

        .login-page {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        .login-card {
          width: 100%;
          max-width: 430px;
          background-color: #ffffff;
          padding: 40px;
          border-radius: 12px;
          box-shadow: 0 5px 25px rgba(0, 0, 0, 0.08);
        }

        /* YizoPay branding */

        .brand {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-bottom: 35px;
        }

        .brand-logo {
          width: 48px;
          height: 48px;
          object-fit: contain;
        }

        .brand h1 {
          color: #142b4a;
          font-size: 30px;
          font-weight: bold;
        }

        /* Welcome section */

        .welcome-section {
          margin-bottom: 28px;
        }

        .welcome-section h2 {
          color: #142b4a;
          font-size: 26px;
          font-weight: bold;
          margin-bottom: 9px;
        }

        .welcome-section p {
          color: #777777;
          font-size: 15px;
        }

        /* Form fields */

        .form-group {
          margin-bottom: 22px;
        }

        .form-group label {
          display: block;
          color: #26364a;
          font-size: 14px;
          font-weight: bold;
          margin-bottom: 9px;
        }

        .form-group input {
          width: 100%;
          height: 48px;
          padding: 0 14px;
          border: 1px solid #d5dbe3;
          border-radius: 6px;
          outline: none;
          font-size: 14px;
          color: #26364a;
        }

        .form-group input:focus {
          border-color: #142b4a;
          box-shadow: 0 0 0 2px rgba(20, 43, 74, 0.08);
        }

        .form-group input::placeholder {
          color: #a0a6af;
        }

        /* Password visibility */

        .password-container {
          position: relative;
        }

        .password-container input {
          padding-right: 48px;
        }

        .eye-button {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          cursor: pointer;
          font-size: 18px;
        }

        /* Forgot password */

        .forgot-password {
          text-align: left;
          margin-top: 10px;
        }

        .forgot-password a {
          color: #1c5da8;
          font-size: 13px;
          text-decoration: none;
        }

        .forgot-password a:hover {
          text-decoration: underline;
        }

        /* Login button */

        .login-button {
          width: 100%;
          height: 48px;
          margin-top: 8px;
          background-color: #142b4a;
          color: #ffffff;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .login-button:hover {
          background-color: #203f68;
        }

        /* Register section */

        .register-section {
          text-align: center;
          margin-top: 25px;
          font-size: 14px;
          color: #777777;
        }

        .register-section a {
          color: #1c5da8;
          font-weight: bold;
          text-decoration: none;
        }

        .register-section a:hover {
          text-decoration: underline;
        }

        /* Mobile screen support */

        @media (max-width: 480px) {
          .login-card {
            padding: 28px 22px;
          }

          .brand h1 {
            font-size: 27px;
          }

          .welcome-section h2 {
            font-size: 24px;
          }
        }
      `}</style>

      <div className="login-page">
        <div className="login-card">

          {/* Logo and company name */}

          <div className="brand">
            <img
              src="/yizopay_logo.png"
              alt="YizoPay Logo"
              className="brand-logo"
            />

            <h1>YizoPay</h1>
          </div>

          {/* Welcome message */}

          <div className="welcome-section">
            <h2>Welcome Back!</h2>
            <p>Please login to your account</p>
          </div>

          {/* Login form */}

          <form onSubmit={handleLogin}>

            {/* Email address */}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>

              <input
                type="email"
                id="email"
                placeholder="Enter an email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            {/* Password */}

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <div className="password-container">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />

                <button
                  type="button"
                  className="eye-button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>

              {/* Forgot password link */}

              <div className="forgot-password">
                <a
                  href="#forgot-password"
                  onClick={handleForgotPassword}
                >
                  Forgot password?
                </a>
              </div>
            </div>

            {/* Login button */}

            <button type="submit" className="login-button">
              Login
            </button>

          </form>

          {/* Register link */}

          <div className="register-section">
            Don't have an account?{" "}
            <a
              href="#register"
              onClick={handleRegister}
            >
              Register
            </a>
          </div>

        </div>
      </div>
    </>
  );
}

export default App;
