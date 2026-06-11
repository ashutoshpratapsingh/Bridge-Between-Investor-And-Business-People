import { useNavigate } from "react-router-dom";

const BankerDashboard = () => {

  const navigate = useNavigate();

  return (
    <div className="container mt-5">

      <h1 className="text-center mb-4">
        Banker Dashboard
      </h1>

      <div className="row">

        <div className="col-md-6">
          <div className="card p-3 shadow">

            <h4>Post Loan</h4>

            <button
              className="btn btn-warning"
              onClick={() =>
                navigate("/create-loan")
              }
            >
              Add Loan
            </button>

          </div>
        </div>

        <div className="col-md-6">
          <div className="card p-3 shadow">

            <h4>View Loans</h4>

            <button
              className="btn btn-primary"
              onClick={() =>
                navigate("/view-loans")
              }
            >
              View Loans
            </button>

          </div>
        </div>

      </div>

    </div>
  );
};

export default BankerDashboard;