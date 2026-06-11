import { useState } from "react";
import axios from "axios";

const AddSolution = () => {

  const [queryId, setQueryId] = useState("");
  const [answer, setAnswer] = useState("");
  const [answeredBy, setAnsweredBy] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.put(
        `http://localhost:5000/api/advisor/solution/${queryId}`,
        {
          answer,
          answeredBy,
        }
      );

      alert("Solution Submitted");

    } catch (error) {

      console.log(error);

      alert("Failed");
    }
  };

  return (
    <div className="container mt-5">

      <h2>Post Solution</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          placeholder="Query ID"
          value={queryId}
          onChange={(e) =>
            setQueryId(e.target.value)
          }
        />

        <input
          className="form-control mb-3"
          placeholder="Advisor Name"
          value={answeredBy}
          onChange={(e) =>
            setAnsweredBy(e.target.value)
          }
        />

        <textarea
          className="form-control mb-3"
          rows="4"
          placeholder="Solution"
          value={answer}
          onChange={(e) =>
            setAnswer(e.target.value)
          }
        />

        <button
          type="submit"
          className="btn btn-success"
        >
          Submit Solution
        </button>

      </form>

    </div>
  );
};

export default AddSolution;