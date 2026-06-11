import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import InvestorDashboard from "./pages/InvestorDashboard";
import BusinessDashboard from "./pages/BusinessDashboard";
import BankerDashboard from "./pages/BankerDashboard";
import AdvisorDashboard from "./pages/AdvisorDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/investor"
          element={<InvestorDashboard />}
        />

        <Route
          path="/business"
          element={<BusinessDashboard />}
        />

        <Route
          path="/banker"
          element={<BankerDashboard />}
        />

        <Route
          path="/advisor"
          element={<AdvisorDashboard />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;