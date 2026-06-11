import { useEffect, useState } from "react";
import axios from "axios";

const ViewBusinessProposals = () => {

  const [proposals, setProposals] = useState([]);

  useEffect(() => {

    const fetchProposals = async () => {

      try {

        const res = await axios.get(
          "http://localhost:5000/api/business/all"
        );

        setProposals(res.data);

      } catch (error) {

        console.log(error);
      }
    };

    fetchProposals();

  }, []);

  return (
    <div className="container mt-5">

      <h2>Business Proposals</h2>

      {proposals.map((proposal) => (

        <div
          key={proposal._id}
          className="card p-3 mt-3 shadow"
        >

          <h4>{proposal.title}</h4>

          <p>
            <strong>Category:</strong> {proposal.category}
          </p>

          <p>
            <strong>Investment Needed:</strong> ₹{proposal.investmentNeeded}
          </p>

          <p>{proposal.description}</p>

        </div>

      ))}

    </div>
  );
};

export default ViewBusinessProposals;