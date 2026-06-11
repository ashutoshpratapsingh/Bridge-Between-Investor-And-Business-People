import { useState } from "react";
import axios from "axios";

const CreateInvestorProposal = () => {

  const [formData, setFormData] = useState({
    investorName: "",
    investmentAmount: "",
    preferredCategory: "",
    details: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/investor/create",
        formData
      );

      alert("Investor Proposal Submitted");

    } catch (error) {

      console.log(error);

      alert("Submission Failed");
    }
  };

  return (
    <div className="container mt-5">

      <h2>Post Investor Proposal</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          name="investorName"
          placeholder="Investor Name"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="investmentAmount"
          placeholder="Investment Amount"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="preferredCategory"
          placeholder="Preferred Category"
          onChange={handleChange}
        />

        <textarea
          className="form-control mb-3"
          rows="4"
          name="details"
          placeholder="Details"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="btn btn-success"
        >
          Submit
        </button>

      </form>

    </div>
  );
};

export default CreateInvestorProposal;