import { useState } from "react";
import axios from "axios";

const CreateQuery = () => {
  const [formData, setFormData] = useState({
    question: "",
    askedBy: "",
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
        "http://localhost:5000/api/advisor/create",
        formData
      );

      alert("Query Submitted");
    } catch (error) {
      console.log(error);
      alert("Submission Failed");
    }
  };

  return (
    <div className="container mt-5">

      <h2>Ask Query</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          name="askedBy"
          placeholder="Your Name"
          onChange={handleChange}
        />

        <textarea
          className="form-control mb-3"
          rows="4"
          name="question"
          placeholder="Enter Your Question"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="btn btn-primary"
        >
          Submit Query
        </button>

      </form>

    </div>
  );
};

export default CreateQuery;