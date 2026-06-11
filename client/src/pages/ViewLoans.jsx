import { useEffect, useState } from "react";
import axios from "axios";

const ViewLoans = () => {

  const [loans, setLoans] = useState([]);

  useEffect(() => {

    const fetchLoans = async () => {

      try {

        const res = await axios.get(
          "http://localhost:5000/api/banker/all"
        );

        setLoans(res.data);

      } catch (error) {

        console.log(error);
      }
    };

    fetchLoans();

  }, []);

  return (
    <div className="container mt-5">

      <h2>Available Loans</h2>

      {loans.map((loan) => (

        <div
          key={loan._id}
          className="card p-3 mt-3"
        >

          <h4>{loan.bankName}</h4>

          <p>
            Loan Amount:
            ₹{loan.loanAmount}
          </p>

          <p>
            Interest Rate:
            {loan.interestRate}%
          </p>

          <p>
            {loan.eligibilityCriteria}
          </p>

        </div>

      ))}

    </div>
  );
};

export default ViewLoans;