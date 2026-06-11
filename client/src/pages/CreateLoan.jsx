import { useState } from "react";
import axios from "axios";

const CreateLoan = () => {
  const [formData, setFormData] = useState({
    bankName: "",
    loanAmount: "",
    interestRate: "",
    eligibilityCriteria: "",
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
        "http://localhost:5000/api/banker/create",
        formData
      );

      alert("Loan Added Successfully");
    } catch (error) {
      console.log(error);

      alert("Failed to Add Loan");
    }
  };

  return (
    <div className="container mt-5">

      <h2>Post Loan Details</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          name="bankName"
          placeholder="Bank Name"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="loanAmount"
          placeholder="Loan Amount"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="interestRate"
          placeholder="Interest Rate"
          onChange={handleChange}
        />

        <textarea
          className="form-control mb-3"
          rows="4"
          name="eligibilityCriteria"
          placeholder="Eligibility Criteria"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="btn btn-warning"
        >
          Add Loan
        </button>

      </form>

    </div>
  );
};

export default CreateLoan;