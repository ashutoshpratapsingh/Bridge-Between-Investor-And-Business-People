import { useNavigate } from "react-router-dom";

const AdvisorDashboard = () => {

  const navigate = useNavigate();

  return (
    <div className="container mt-5">

      <h1 className="text-center mb-4">
        Advisor Dashboard
      </h1>

      <div className="row">

        <div className="col-md-6">
          <div className="card p-3 shadow">

            <h4>View Queries</h4>

            <button
              className="btn btn-primary"
              onClick={() =>
                navigate("/view-queries")
              }
            >
              View Queries
            </button>

          </div>
        </div>

        <div className="col-md-6">
          <div className="card p-3 shadow">

            <h4>Post Solution</h4>

            <button
              className="btn btn-success"
              onClick={() =>
                navigate("/add-solution")
              }
            >
              Add Solution
            </button>

          </div>
        </div>

      </div>

    </div>
  );
};

export default AdvisorDashboard;