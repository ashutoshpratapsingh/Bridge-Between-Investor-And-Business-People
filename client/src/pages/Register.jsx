import { useState } from "react";
import axios from "axios";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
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
      "http://localhost:5000/api/auth/register",
      formData
    );

    alert("Registration Successful");

    console.log(res.data);

  } catch (error) {

    console.log(error);

    alert("Registration Failed");
  }
};

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h2 className="text-center mb-4">
          Register
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            type="text"
            name="name"
            placeholder="Enter Name"
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            type="email"
            name="email"
            placeholder="Enter Email"
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            type="password"
            name="password"
            placeholder="Enter Password"
            onChange={handleChange}
            required
          />

          <select
            className="form-select mb-3"
            name="role"
            onChange={handleChange}
            required
          >
            <option value="">
              Select Role
            </option>

            <option value="investor">
              Investor
            </option>

            <option value="business">
              Business People
            </option>

            <option value="banker">
              Banker
            </option>

            <option value="advisor">
              Business Advisor
            </option>
          </select>

          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;