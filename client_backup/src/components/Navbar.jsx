import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">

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