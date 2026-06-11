import { useEffect, useState } from "react";
import axios from "axios";

const ViewInvestorProposals = () => {

  const [proposals, setProposals] = useState([]);

  useEffect(() => {

    const fetchData = async () => {

      try {

        const res = await axios.get(
          "http://localhost:5000/api/investor/all"
        );

        setProposals(res.data);

      } catch (error) {

        console.log(error);
      }
    };

    fetchData();

  }, []);

  return (
    <div className="container mt-5">

      <h2>Investor Proposals</h2>

      {proposals.map((proposal) => (

        <div
          key={proposal._id}
          className="card p-3 mt-3"
        >

          <h4>{proposal.investorName}</h4>

          <p>
            Investment Amount:
            ₹{proposal.investmentAmount}
          </p>

          <p>
            Preferred Category:
            {proposal.preferredCategory}
          </p>

          <p>{proposal.details}</p>

        </div>

      ))}

    </div>
  );
};

export default ViewInvestorProposals;