import "./style.css";
import instagramLogo from "./assets/instagram.png";
import phoneImage from "./assets/phone.png";
import Google_play from "./assets/GooglePlay.jpeg";
import Microsoft from "./assets/microsoft.png";
import { FaFacebookSquare } from "react-icons/fa";

const Login = () => {
  return (
    <div className="page-container">
      
      {/* MAIN CONTENT */}
      <div className="content">
        <div className="main-container">
          {/* Phone image - desktop only */}
          <div className="image-section">
            <img src={phoneImage} alt="Instagram phone preview" />
          </div>

          {/* Login section */}
          <div className="login-section">
            <div className="login-box">
              <img
                src={instagramLogo}
                alt="Instagram"
                className="insta-logo"
              />

              <input
                type="text"
                placeholder="Phone number, username, or email address"
              />
              <input
                type="password"
                placeholder="Password"
              />

              <button className="login-btn">Log in</button>

              <div className="divider">
                <span></span>
                <p>OR</p>
                <span></span>
              </div>

              {/*Facebook */}
          <div className="facebook-login">
              <button type="button">
              <FaFacebookSquare className="fb-icon" />
              Log in with Facebook
              </button>
          </div>
              <p className="forgot">Forgotten your password?</p>
            </div>

            <div className="signup-box">
              <p>
                Don't have an account? <span>Sign up</span>
              </p>
            </div>
          </div>
        </div>

        {/* Get the app */}
        <div className="get-app">
          <p>Get the app.</p>
          <div className="app-buttons">
            <img
              src={Google_play}
              alt="Google Play"
            />
            <img
              src={Microsoft}
              alt="Microsoft Store"
            />
          </div>
        </div>
      </div>

      {/* FOOTER (ALWAYS BOTTOM) */}
      <footer className="footer">
        <ul>
          <li>Meta</li>
          <li>About</li>
          <li>Blog</li>
          <li>Jobs</li>
          <li>Help</li>
          <li>API</li>
          <li>Privacy</li>
          <li>Terms</li>
          <li>Locations</li>
          <li>Instagram Lite</li>
          <li>Threads</li>
          <li>Contact uploading and non-users</li>
          <li>Meta Verified</li>
        </ul>
        <p>© 2026 Instagram from Meta</p>
      </footer>
    </div>
  );
};

export default Login;
