import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <div className="text-center mb-5">
          <h1 className="display-4">
            Bridge Between Investor And Business People
          </h1>

          <p className="lead">
            Connecting Investors, Entrepreneurs,
            Bankers and Business Advisors on a
            single platform.
          </p>

          <Link
            to="/register"
            className="btn btn-primary me-3"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="btn btn-success"
          >
            Login
          </Link>
        </div>

        <div className="row">

          <div className="col-md-3 mb-3">
            <div className="card h-100 shadow">
              <div className="card-body">
                <h4>Investor</h4>
                <p>
                  View business proposals and
                  invest in promising ideas.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card h-100 shadow">
              <div className="card-body">
                <h4>Business People</h4>
                <p>
                  Post startup ideas and connect
                  with investors.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card h-100 shadow">
              <div className="card-body">
                <h4>Banker</h4>
                <p>
                  Provide loan opportunities and
                  financial assistance.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card h-100 shadow">
              <div className="card-body">
                <h4>Advisor</h4>
                <p>
                  Guide entrepreneurs and answer
                  business queries.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Home;