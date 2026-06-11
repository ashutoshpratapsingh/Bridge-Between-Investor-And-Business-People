import { useEffect, useState } from "react";
import axios from "axios";

const ViewQueries = () => {

  const [queries, setQueries] = useState([]);

  useEffect(() => {

    const fetchQueries = async () => {

      try {

        const res = await axios.get(
          "http://localhost:5000/api/advisor/all"
        );

        setQueries(res.data);

      } catch (error) {

        console.log(error);
      }
    };

    fetchQueries();

  }, []);

  return (
    <div className="container mt-5">

      <h2>Queries</h2>

      {queries.map((query) => (

        <div
          key={query._id}
          className="card p-3 mt-3"
        >

          <h5>{query.question}</h5>

          <p>
            Asked By:
            {query.askedBy}
          </p>

          <p>
            Answer:
            {query.answer || "Not Answered Yet"}
          </p>

        </div>

      ))}

    </div>
  );
};

export default ViewQueries;