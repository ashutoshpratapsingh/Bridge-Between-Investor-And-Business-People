import { useNavigate } from "react-router-dom";

const BusinessDashboard = () => {

  const navigate = useNavigate();

  return (
    <div className="container mt-5">

      <h1 className="text-center mb-4">
        Business Dashboard
      </h1>

      <div className="row">

        <div className="col-md-6">
          <div className="card p-3 shadow">

            <h4>Post Business Idea</h4>

            <button
              className="btn btn-primary"
              onClick={() =>
                navigate("/create-business-proposal")
              }
            >
              Create Idea
            </button>

          </div>
        </div>

        <div className="col-md-6">
          <div className="card p-3 shadow">

            <h4>Ask Advisor Query</h4>

            <button
              className="btn btn-success"
              onClick={() =>
                navigate("/create-query")
              }
            >
              Ask Query
            </button>

          </div>
        </div>

      </div>

    </div>
  );
};

export default BusinessDashboard;