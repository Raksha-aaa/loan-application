import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>🏦 Loan App</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/loan-form">
          Apply Loan
        </Link>

        <Link to="/my-applications">
  📄 My Applications
</Link>

        <Link to="/status">
  📊 Loan Status
</Link>

        <Link to="/admin">
          Admin Dashboard
        </Link>

        <Link to="/login">
          Login
        </Link>

        <Link to="/register">
          Register
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;