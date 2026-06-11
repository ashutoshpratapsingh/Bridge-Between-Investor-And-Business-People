import { useNavigate } from "react-router-dom";

const InvestorDashboard = () => {

  const navigate = useNavigate();

  return (
    <div className="container mt-5">

      <h1 className="text-center mb-4">
        Investor Dashboard
      </h1>

      <div className="row">

        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h4>Business Proposals</h4>

            <button
              className="btn btn-primary"
              onClick={() =>
                navigate("/view-business-proposals")
              }
            >
              View Ideas
            </button>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h4>Investor Proposal</h4>

            <button
              className="btn btn-success"
              onClick={() =>
                navigate("/create-investor-proposal")
              }
            >
              Post Proposal
            </button>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h4>Available Loans</h4>

            <button
              className="btn btn-warning"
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

export default InvestorDashboard;