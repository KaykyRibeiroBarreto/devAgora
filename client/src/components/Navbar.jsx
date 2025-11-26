import { Link } from "react-router-dom";
import "./Navbar.scss";

function Navbar() {
  return (
    <div className="navbar">
      <div className="nav-container">

        {/* LOGO */}
        <div className="logo">
          <Link to="/">
            <p>DevAgora</p>
          </Link>
        </div>

        {/* LINKS */}
        <div className="links">
          <h6>
            <Link to="/">Home</Link>
          </h6>

          <h6>
            <Link to="/login">Login</Link>
          </h6>

          <h6>
            <Link to="/register">Register</Link>
          </h6>

          <span className="write">
            <Link to="/write">Write</Link>
          </span>
        </div>

      </div>
    </div>
  );
}

export default Navbar;