import { useState } from "react";
import axios from "axios";

const CreateBusinessProposal = () => {

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    investmentNeeded: "",
    description: "",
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

      const res = await axios.post(
        "http://localhost:5000/api/business/create",
        formData
      );

      console.log(res.data);

      alert("Business Idea Submitted");

    } catch (error) {

      console.log(error);

      alert("Submission Failed");
    }
  };

  return (
    <div className="container mt-5">

      <h2>Post Business Idea</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          name="title"
          placeholder="Business Title"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="category"
          placeholder="Business Category"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="investmentNeeded"
          placeholder="Investment Required"
          onChange={handleChange}
        />

        <textarea
          className="form-control mb-3"
          rows="4"
          name="description"
          placeholder="Business Description"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="btn btn-primary"
        >
          Submit Idea
        </button>

      </form>

    </div>
  );
};

export default CreateBusinessProposal;