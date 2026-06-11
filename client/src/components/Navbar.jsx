import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand">
        Bridge Between Investor And Business People
      </span>

      <div className="d-flex align-items-center">
        
        <Link
          className="navbar-brand"
          to="/"
        >
          Bridge Connect
        </Link>

        <div>
          <Link
            className="btn btn-outline-light me-2"
            to="/login"
          >
            Login
          </Link>

          <Link
            className="btn btn-warning"
            to="/register"
          >
            Register
          </Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;